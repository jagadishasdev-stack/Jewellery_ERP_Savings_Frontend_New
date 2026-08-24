import React, { useState,useContext } from "react";
import {
  Box,
  TextField,
  Button,
  Snackbar,
  Alert,
  Typography,
  MenuItem,
  InputAdornment,
  IconButton,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { GrPhone } from "react-icons/gr";
import theme from "../theme";
import axios from "axios";
import APP_CONFIG from "../config/constants";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const SearchCustomer = () => {
  const navigate = useNavigate();
  const { adminUser } = useContext(AuthContext);
  const [searchBy, setSearchBy] = useState("mobile");
  const [mobile, setMobile] = useState("");
  const [groupCode, setGroupCode] = useState("");
  const [memberNumber, setMemberNumber] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "warning",
  });

  const handleSearchByChange = (e) => {
    setSearchBy(e.target.value);
    setMobile("");
    setGroupCode("");
    setMemberNumber("");
    setUserData(null); // reset previous result
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobile") {
      if (/^\d*$/.test(value)) setMobile(value);
    } else if (name === "groupCode") {
      setGroupCode(value);
    } else if (name === "memberNumber") {
      if (/^\d*$/.test(value)) setMemberNumber(value);
    }
  };

  const handleSnackbarClose = () => setSnackbar({ ...snackbar, open: false });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (searchBy === "mobile" && mobile.length !== 10) {
      setSnackbar({
        open: true,
        message: "Please enter a valid 10-digit mobile number",
        severity: "warning",
      });
      return;
    }

    if (
      searchBy === "groupAndMemberNo" &&
      (!groupCode.trim() || !memberNumber.trim())
    ) {
      setSnackbar({
        open: true,
        message: "Please enter both Group Code and Member Number",
        severity: "warning",
      });
      return;
    }

    setLoading(true);

    try {
      const storeId = APP_CONFIG.STORE_ID;
      const branch = adminUser.branch;

      const searchValue =
        searchBy === "mobile"
          ? mobile
          : `${groupCode.trim()}-${memberNumber.trim()}`;

      const url = `${process.env.REACT_APP_API_BASE_URL}/api/core/member-with-group?idAndGroup=${searchValue}&storeID=${storeId}&branch=${branch}`;

      const { data } = await axios.get(url);
      setUserData(data);
    } catch (error) {
      console.error("Fetch error:", error);
      setSnackbar({
        open: true,
        message: "Error fetching data. Please try again.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDataForward = (e, data) => {
    e.stopPropagation();

    if (!data) {
      setSnackbar({
        open: true,
        message: "Could not fetch data. Please try again later!",
        severity: "warning",
      });
      return;
    }

    const userInfo = {
      name: data.name,
      email: data.email,
      address1: data.address1,
      address2: data.address2,
      mobile: data.mobile,
    };

    navigate("/paymentandledger", {
      state: {
        data,
        userInfo,
      },
    });
  };

  const commonInputStyles = {
    "& .MuiOutlinedInput-root": {
      height: "40px",
      borderRadius: "20px",
      backgroundColor: "#fff",
      "& fieldset": {
        borderColor: "#ccc",
      },
      "&:hover fieldset": {
        borderColor: "#ccc",
      },
      "&.Mui-focused fieldset": {
        borderColor: theme.colors.primaryButton,
      },
    },
    "& .MuiInputLabel-root": {
      color: "#999",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#999",
    },
  };

  return (
    <>
      {/* Form Section */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: "100%",
          borderRadius: 2,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          maxWidth: 500,
          mx: "auto",
          mt: 3,
        }}
      >
        <TextField
          select
          label="Search By"
          value={searchBy}
          onChange={handleSearchByChange}
          fullWidth
          sx={commonInputStyles}
        >
          <MenuItem value="mobile">Mobile</MenuItem>
          <MenuItem value="groupAndMemberNo">Group and Member No.</MenuItem>
        </TextField>

        {searchBy === "mobile" ? (
          <TextField
            name="mobile"
            placeholder="Enter mobile number"
            value={mobile}
            onChange={handleInputChange}
            fullWidth
            inputProps={{
              maxLength: 10,
              inputMode: "numeric",
            }}
            sx={commonInputStyles}
            InputProps={{
              endAdornment: mobile && (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => {
                      setMobile("");
                      setUserData(null);
                    }}
                  >
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        ) : (
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              name="groupCode"
              placeholder="Group Code"
              value={groupCode}
              onChange={handleInputChange}
              fullWidth
              sx={commonInputStyles}
            />
            <TextField
              name="memberNumber"
              placeholder="Member Number"
              value={memberNumber}
              onChange={handleInputChange}
              fullWidth
              inputProps={{ inputMode: "numeric" }}
              sx={commonInputStyles}
            />
          </Box>
        )}

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button
            type="submit"
            variant="contained"
            sx={{
              width: "100%",
              borderRadius: "20px",
              textTransform: "none",
              backgroundColor: theme.colors.primaryButton,
            }}
          >
            Search
          </Button>
        </Box>
      </Box>

      {/* Loader */}
      {loading && (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Typography variant="body1" color="text.secondary">
            Searching...
          </Typography>
        </Box>
      )}

      {/* No User Found */}
      {userData && !loading && userData.length === 0 && (
        <Box sx={{ textAlign: "center", margin: 5 }}>
          <Typography variant="body2" color="text.disabled">
            No customer found...
          </Typography>
        </Box>
      )}

      {/* User List */}
      {userData && !loading && userData.length > 0 && (
        <Box sx={{ mt: 4 }}>
          {userData.map((data, index) => (
            <Box
              key={index}
              sx={{
                height: "71px",
                width: "100vw",
                marginLeft: "-24px",
                borderBottom: `2px solid ${theme.ledger.ledgerListSeparatorLineCol}`,
                borderRadius: 2,
                padding: "16px 30px",
                mb: 1,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ width: "70%" }}>
                <Typography
                  sx={{ fontSize: "16px", fontWeight: 600 }}
                  color={theme.colors.primaryHeading}
                >
                  {data.name}
                </Typography>
                <Typography
                  variant="body2"
                  color={theme.ledger.secondaryTextCol}
                >
                  <GrPhone
                    style={{
                      fontSize: "16px",
                      marginRight: "4px",
                      verticalAlign: "middle",
                      stroke: theme.ledger.secondaryTextCol,
                      fill: "none",
                      strokeWidth: 1.5,
                    }}
                  />{" "}
                  {data.mobile} | {data.mgroup}-{data.member_no}
                </Typography>
              </Box>
              <Box
                sx={{
                  width: "25%",
                  display: "flex",
                  flexDirection: "column",
                  padding: 0,
                }}
              >
                <Box
                  sx={{
                    fontWeight: 600,
                    fontSize: "16px",
                    color: theme.colors.primaryHeading,
                  }}
                >
                  {`${data.amountPaid}/-`}
                </Box>
                <Box
                  onClick={(e) => handleDataForward(e, data)}
                  sx={{
                    fontSize: "12px",
                    color: theme.colors.primaryButton,
                  }}
                >
                  View more
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={{ bottom: "72px !important" }} // Override default MUI style
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default SearchCustomer;
