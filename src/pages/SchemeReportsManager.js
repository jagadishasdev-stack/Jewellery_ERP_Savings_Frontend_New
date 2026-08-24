import React, { useContext, useEffect, useMemo, useState } from "react";
import {
  Box, Container, Typography, TextField, Button, MenuItem, Grid, Card,
  CardContent, Snackbar, Alert, Tabs, Tab, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, CircularProgress,
} from "@mui/material";
import axios from "axios";
import { StoreContext } from "../contexts/StoreContext";
import APP_CONFIG from "../config/constants";

const API_BASE = process.env.REACT_APP_API_BASE_URL;

const fmtMoney = (v) =>
  `₹${Number(v || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const todayStr = () => new Date().toISOString().slice(0, 10);
const monthAgoStr = () => {
  const d = new Date();
  d.setMonth(d.getMonth() - 1);
  return d.toISOString().slice(0, 10);
};

function SummaryCard({ label, value, color = "primary.main" }) {
  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent>
        <Typography variant="caption" color="text.secondary">{label}</Typography>
        <Typography variant="h6" sx={{ color, fontWeight: 700 }}>{value}</Typography>
      </CardContent>
    </Card>
  );
}

const headerRowSx = { bgcolor: "#1a237e" };
const headerCellSx = { color: "#fff", fontWeight: 700, py: 1.5, fontSize: 13, whiteSpace: "nowrap" };

function SchemeReportsManager() {
  const { storePlans } = useContext(StoreContext);
  const [branch] = useState(APP_CONFIG.BRANCH);
  const [groupCode, setGroupCode] = useState("");
  const [fromDate, setFromDate] = useState(monthAgoStr());
  const [toDate, setToDate] = useState(todayStr());

  const [summary, setSummary] = useState(null);
  const [loadingSummary, setLoadingSummary] = useState(false);

  const [tab, setTab] = useState(0);
  const [adjustments, setAdjustments] = useState([]);
  const [maturityList, setMaturityList] = useState([]);
  const [bonusList, setBonusList] = useState([]);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });

  const groups = useMemo(() => storePlans || [], [storePlans]);

  const fetchSummary = async () => {
    setLoadingSummary(true);
    try {
      const params = {
        store_id: APP_CONFIG.STORE_ID,
        branch_id: branch,
        from: fromDate,
        to: toDate,
      };
      if (groupCode) params.group_code = groupCode;
      const res = await axios.get(`${API_BASE}/api/admin/scheme-reports/summary`, { params });
      setSummary(res.data.data);
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to load scheme summary";
      setSnackbar({ open: true, message: msg, severity: "error" });
      setSummary(null);
    } finally {
      setLoadingSummary(false);
    }
  };

  const fetchAdjustments = async () => {
    setLoadingDetail(true);
    try {
      const params = {
        store_id: APP_CONFIG.STORE_ID,
        branch_id: branch,
        from: fromDate,
        to: toDate,
        limit: 100,
      };
      if (groupCode) params.group_code = groupCode;
      const res = await axios.get(`${API_BASE}/api/admin/scheme-reports/adjustments`, { params });
      setAdjustments(res.data.data.items || []);
    } catch (error) {
      setSnackbar({ open: true, message: "Failed to load adjustment details", severity: "error" });
    } finally {
      setLoadingDetail(false);
    }
  };

  const fetchMaturityBonus = async (kind) => {
    setLoadingDetail(true);
    try {
      const params = { store_id: APP_CONFIG.STORE_ID, branch_id: branch, kind };
      if (groupCode) params.group_code = groupCode;
      const res = await axios.get(`${API_BASE}/api/admin/scheme-reports/maturity-bonus`, { params });
      if (kind === "maturity") setMaturityList(res.data.data.items || []);
      else setBonusList(res.data.data.items || []);
    } catch (error) {
      setSnackbar({ open: true, message: `Failed to load ${kind} list`, severity: "error" });
    } finally {
      setLoadingDetail(false);
    }
  };

  useEffect(() => {
    fetchSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (tab === 1) fetchAdjustments();
    if (tab === 2) fetchMaturityBonus("maturity");
    if (tab === 3) fetchMaturityBonus("bonus");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleApplyFilters = () => {
    fetchSummary();
    if (tab === 1) fetchAdjustments();
    if (tab === 2) fetchMaturityBonus("maturity");
    if (tab === 3) fetchMaturityBonus("bonus");
  };

  return (
    <Container maxWidth="md">
      <Box mt={4} mb={2}>
        <Typography variant="h5" gutterBottom>
          Scheme Reports
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Opening/closing balance, adjustment details, maturity &amp; bonus counts for your savings scheme.
        </Typography>
      </Box>

      {/* ── Filters ───────────────────────────────────────────────────── */}
      <Card variant="outlined" sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={4}>
              <TextField
                select fullWidth label="Group (all groups if blank)"
                value={groupCode} onChange={(e) => setGroupCode(e.target.value)}
              >
                <MenuItem value="">All Groups</MenuItem>
                {groups.map((g) => (
                  <MenuItem key={g.code} value={g.code}>
                    {g.code} {g.scheme_name ? `— ${g.scheme_name}` : ""}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={6} sm={3}>
              <TextField
                fullWidth type="date" label="From" InputLabelProps={{ shrink: true }}
                value={fromDate} onChange={(e) => setFromDate(e.target.value)}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <TextField
                fullWidth type="date" label="To" InputLabelProps={{ shrink: true }}
                value={toDate} onChange={(e) => setToDate(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Button fullWidth variant="contained" onClick={handleApplyFilters}>
                Apply
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* ── Summary cards ─────────────────────────────────────────────── */}
      {loadingSummary ? (
        <Box display="flex" justifyContent="center" my={4}><CircularProgress /></Box>
      ) : summary ? (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6} sm={4}>
            <SummaryCard label="Opening Balance" value={fmtMoney(summary.opening_balance)} />
          </Grid>
          <Grid item xs={6} sm={4}>
            <SummaryCard label="Closing Balance" value={fmtMoney(summary.closing_balance)} color="success.main" />
          </Grid>
          <Grid item xs={6} sm={4}>
            <SummaryCard label="Collected (in range)" value={`${fmtMoney(summary.collected_total)} · ${summary.collected_count} txns`} />
          </Grid>
          <Grid item xs={6} sm={4}>
            <SummaryCard label="Adjustments (in range)" value={`${fmtMoney(summary.adjustment_total)} · ${summary.adjustment_count} entries`} color="warning.main" />
          </Grid>
          <Grid item xs={6} sm={4}>
            <SummaryCard label="Members Matured" value={summary.maturity_completed_count} color="secondary.main" />
          </Grid>
          <Grid item xs={6} sm={4}>
            <SummaryCard label="Bonus Issued" value={summary.bonus_issued_count} color="secondary.main" />
          </Grid>
        </Grid>
      ) : null}

      {/* ── Drill-down tabs ───────────────────────────────────────────── */}
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab label="Overview" />
        <Tab label="Adjustment Details" />
        <Tab label="Matured Members" />
        <Tab label="Bonus Recipients" />
      </Tabs>

      {loadingDetail && (
        <Box display="flex" justifyContent="center" my={3}><CircularProgress size={28} /></Box>
      )}

      {!loadingDetail && tab === 1 && (
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow sx={headerRowSx}>
                {["Date", "Voucher", "Member", "Group", "Amount", "Remark"].map((h) => (
                  <TableCell key={h} sx={headerCellSx}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {adjustments.length === 0 ? (
                <TableRow><TableCell colSpan={6} align="center">No adjustments in this range.</TableCell></TableRow>
              ) : adjustments.map((a, i) => (
                <TableRow key={a.id} hover sx={{ bgcolor: i % 2 === 0 ? "#fff" : "#f8faff" }}>
                  <TableCell>{a.voucher_date}</TableCell>
                  <TableCell>{a.voucher_no}</TableCell>
                  <TableCell>{a.member_name} ({a.member_no})</TableCell>
                  <TableCell>{a.group_code}</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{fmtMoney(a.amount)}</TableCell>
                  <TableCell>{a.remark || "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!loadingDetail && tab === 2 && (
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow sx={headerRowSx}>
                {["Member No", "Name", "Mobile", "Group", "Maturity Date"].map((h) => (
                  <TableCell key={h} sx={headerCellSx}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {maturityList.length === 0 ? (
                <TableRow><TableCell colSpan={5} align="center">No matured members found.</TableCell></TableRow>
              ) : maturityList.map((m, i) => (
                <TableRow key={m.member_id} hover sx={{ bgcolor: i % 2 === 0 ? "#fff" : "#f8faff" }}>
                  <TableCell>{m.member_no}</TableCell>
                  <TableCell>{m.member_name}</TableCell>
                  <TableCell>{m.mobile}</TableCell>
                  <TableCell>{m.group_code}</TableCell>
                  <TableCell>{m.maturity_dt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!loadingDetail && tab === 3 && (
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow sx={headerRowSx}>
                {["Member No", "Name", "Mobile", "Group"].map((h) => (
                  <TableCell key={h} sx={headerCellSx}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {bonusList.length === 0 ? (
                <TableRow><TableCell colSpan={4} align="center">No bonus recipients found.</TableCell></TableRow>
              ) : bonusList.map((m, i) => (
                <TableRow key={m.member_id} hover sx={{ bgcolor: i % 2 === 0 ? "#fff" : "#f8faff" }}>
                  <TableCell>{m.member_no}</TableCell>
                  <TableCell>{m.member_name}</TableCell>
                  <TableCell>{m.mobile}</TableCell>
                  <TableCell>{m.group_code}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default SchemeReportsManager;
