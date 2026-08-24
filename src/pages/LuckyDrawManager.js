import React, { useContext, useEffect, useMemo, useState } from "react";
import {
  Box, Container, Typography, TextField, Button, MenuItem, Grid, Card,
  CardContent, Snackbar, Alert, Stack, Chip, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Collapse, IconButton,
  CircularProgress, Dialog, DialogTitle, DialogContent, DialogActions,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import CasinoIcon from "@mui/icons-material/Casino";
import axios from "axios";
import { StoreContext } from "../contexts/StoreContext";
import APP_CONFIG from "../config/constants";

const API_BASE = process.env.REACT_APP_API_BASE_URL;

const headerRowSx = { bgcolor: "#1a237e" };
const headerCellSx = { color: "#fff", fontWeight: 700, py: 1.5, fontSize: 13, whiteSpace: "nowrap" };

const STATUS_COLOR = { draft: "warning", completed: "success" };

function LuckyDrawManager() {
  const { storePlans } = useContext(StoreContext);
  const branch = APP_CONFIG.BRANCH;
  const groups = useMemo(() => storePlans || [], [storePlans]);

  // ── Create-draw form ─────────────────────────────────────────────────
  const [groupCode, setGroupCode] = useState("");
  const [title, setTitle] = useState("");
  const [prizeDescription, setPrizeDescription] = useState("");
  const [eligibility, setEligibility] = useState("all");
  const [numWinners, setNumWinners] = useState(1);
  const [creating, setCreating] = useState(false);

  // ── List of draws + expanded winners ─────────────────────────────────
  const [draws, setDraws] = useState([]);
  const [loadingDraws, setLoadingDraws] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [winnersById, setWinnersById] = useState({});
  const [runningId, setRunningId] = useState(null);
  const [confirmRunId, setConfirmRunId] = useState(null);

  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });

  const fetchDraws = async () => {
    setLoadingDraws(true);
    try {
      const res = await axios.get(`${API_BASE}/api/admin/lucky-draw`, {
        params: { store_id: APP_CONFIG.STORE_ID, branch },
      });
      setDraws(res.data.data || []);
    } catch (error) {
      setSnackbar({ open: true, message: "Failed to load lucky draws", severity: "error" });
    } finally {
      setLoadingDraws(false);
    }
  };

  useEffect(() => {
    fetchDraws();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreate = async () => {
    if (!groupCode || !title.trim()) {
      setSnackbar({ open: true, message: "Group and title are required", severity: "warning" });
      return;
    }
    setCreating(true);
    try {
      const res = await axios.post(`${API_BASE}/api/admin/lucky-draw/create`, {
        store_id: APP_CONFIG.STORE_ID,
        branch,
        group_code: groupCode,
        title: title.trim(),
        prize_description: prizeDescription.trim() || undefined,
        eligibility,
        num_winners: Number(numWinners) || 1,
        created_by: "store-admin",
      });
      setSnackbar({ open: true, message: `Draft created — ${res.data.data.eligible_count} eligible members.`, severity: "success" });
      setTitle("");
      setPrizeDescription("");
      setNumWinners(1);
      fetchDraws();
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to create draw";
      setSnackbar({ open: true, message: msg, severity: "error" });
    } finally {
      setCreating(false);
    }
  };

  const handleRun = async (id) => {
    setRunningId(id);
    setConfirmRunId(null);
    try {
      const res = await axios.post(`${API_BASE}/api/admin/lucky-draw/${id}/run`);
      setWinnersById((prev) => ({ ...prev, [id]: res.data.data.winners }));
      setExpandedId(id);
      setSnackbar({ open: true, message: "Draw complete — winners picked!", severity: "success" });
      fetchDraws();
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to run draw";
      setSnackbar({ open: true, message: msg, severity: "error" });
    } finally {
      setRunningId(null);
    }
  };

  const toggleExpand = async (draw) => {
    const isOpening = expandedId !== draw.id;
    setExpandedId(isOpening ? draw.id : null);
    if (isOpening && draw.status === "completed" && !winnersById[draw.id]) {
      try {
        const res = await axios.get(`${API_BASE}/api/admin/lucky-draw/${draw.id}`);
        setWinnersById((prev) => ({ ...prev, [draw.id]: res.data.data.winners }));
      } catch {
        setSnackbar({ open: true, message: "Failed to load winners", severity: "error" });
      }
    }
  };

  return (
    <Container maxWidth="md">
      <Box mt={4} mb={2}>
        <Typography variant="h5" gutterBottom>
          <CasinoIcon sx={{ verticalAlign: "middle", mr: 1 }} />
          Lucky Draw
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Run a promotional draw among a scheme group's members. Separate from the scheme's own chit-fund draw schedule.
        </Typography>
      </Box>

      {/* ── Create draft ──────────────────────────────────────────────── */}
      <Card variant="outlined" sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" gutterBottom>New Draw</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                select fullWidth label="Group" value={groupCode}
                onChange={(e) => setGroupCode(e.target.value)}
              >
                {groups.map((g) => (
                  <MenuItem key={g.code} value={g.code}>
                    {g.code} {g.scheme_name ? `— ${g.scheme_name}` : ""}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                select fullWidth label="Eligibility" value={eligibility}
                onChange={(e) => setEligibility(e.target.value)}
              >
                <MenuItem value="all">All active members</MenuItem>
                <MenuItem value="matured">Matured members only</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth label="Draw Title" value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Diwali Lucky Draw 2026"
              />
            </Grid>
            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth label="Prize Description (optional)" value={prizeDescription}
                onChange={(e) => setPrizeDescription(e.target.value)}
                placeholder="e.g. 1g Gold Coin"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth type="number" label="No. of Winners" value={numWinners}
                onChange={(e) => setNumWinners(e.target.value)}
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="contained" onClick={handleCreate} disabled={creating}
                startIcon={creating ? <CircularProgress size={16} color="inherit" /> : null}
              >
                {creating ? "Creating..." : "Create Draft"}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* ── List of draws ─────────────────────────────────────────────── */}
      <Typography variant="subtitle1" gutterBottom>Past &amp; Draft Draws</Typography>
      {loadingDraws ? (
        <Box display="flex" justifyContent="center" my={4}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow sx={headerRowSx}>
                {["", "Title", "Group", "Eligibility", "Winners", "Status", "Action"].map((h) => (
                  <TableCell key={h} sx={headerCellSx}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {draws.length === 0 ? (
                <TableRow><TableCell colSpan={7} align="center">No draws yet.</TableCell></TableRow>
              ) : draws.map((d, i) => (
                <React.Fragment key={d.id}>
                  <TableRow hover sx={{ bgcolor: i % 2 === 0 ? "#fff" : "#f8faff" }}>
                    <TableCell>
                      <IconButton size="small" onClick={() => toggleExpand(d)}>
                        {expandedId === d.id ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                      </IconButton>
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>{d.title}</TableCell>
                    <TableCell>{d.group_code}</TableCell>
                    <TableCell>{d.eligibility === "matured" ? "Matured only" : "All"} ({d.eligible_count ?? "—"})</TableCell>
                    <TableCell>{d.num_winners}</TableCell>
                    <TableCell>
                      <Chip size="small" label={d.status} color={STATUS_COLOR[d.status] || "default"} />
                    </TableCell>
                    <TableCell>
                      {d.status === "draft" ? (
                        <Button
                          size="small" variant="contained" color="secondary"
                          disabled={runningId === d.id}
                          onClick={() => setConfirmRunId(d.id)}
                        >
                          {runningId === d.id ? "Running..." : "Run Draw"}
                        </Button>
                      ) : (
                        <Typography variant="caption" color="text.secondary">
                          {d.drawn_date ? new Date(d.drawn_date).toLocaleString() : ""}
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={7} sx={{ p: 0, border: 0 }}>
                      <Collapse in={expandedId === d.id} unmountOnExit>
                        <Box p={2} bgcolor="#fafafa">
                          {d.prize_description && (
                            <Typography variant="body2" gutterBottom>
                              <strong>Prize:</strong> {d.prize_description}
                            </Typography>
                          )}
                          {d.status === "draft" ? (
                            <Typography variant="body2" color="text.secondary">
                              Not run yet — {d.eligible_count} members were eligible when this draft was created.
                            </Typography>
                          ) : winnersById[d.id] ? (
                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell>Rank</TableCell>
                                  <TableCell>Member No</TableCell>
                                  <TableCell>Name</TableCell>
                                  <TableCell>Mobile</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {winnersById[d.id].map((w) => (
                                  <TableRow key={w.id}>
                                    <TableCell>#{w.prize_rank}</TableCell>
                                    <TableCell>{w.member_no}</TableCell>
                                    <TableCell>{w.member_name}</TableCell>
                                    <TableCell>{w.mobile}</TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          ) : (
                            <CircularProgress size={20} />
                          )}
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* ── Confirm-run dialog ────────────────────────────────────────── */}
      <Dialog open={!!confirmRunId} onClose={() => setConfirmRunId(null)}>
        <DialogTitle>Run this lucky draw?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            Winners will be picked at random and stored permanently. This cannot be undone or re-run.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmRunId(null)}>Cancel</Button>
          <Button variant="contained" color="secondary" onClick={() => handleRun(confirmRunId)}>
            Yes, Run Draw
          </Button>
        </DialogActions>
      </Dialog>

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

export default LuckyDrawManager;
