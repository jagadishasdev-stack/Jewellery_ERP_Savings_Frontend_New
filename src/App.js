import React, { useState, useEffect, useContext, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";
// import { AppUpdate } from '@capawesome/capacitor-app-update';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import { usePushNotifications } from "./initPushNotifications";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import VerifyOtp from "./components/OtpVerificationPage";
import VerifyOtpPage from "./components/VerifyOtpPage";

import DashboardPage from "./components/DashboardPage";
import DashboardPage2 from "./components/DashboardPage2";
import DashboardPage3 from "./components/DashboardPage3";

import UserList from "./components/UserList";
import NotFound from "./components/NotFound";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import StoreManager from "./pages/StoreManager";
import BranchManager from "./pages/BranchManager";
import StoreAdmin from "./pages/StoreAdminManager";
import SmsTemplateManager from "./pages/SmsTemplateManager";
import LuckyDrawManager from "./pages/LuckyDrawManager";
import SchemeReportsManager from "./pages/SchemeReportsManager";

import { StoreProvider } from "./contexts/StoreContext";
import { CartWishlistProvider } from "./contexts/CartWishlistContext";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme";
import Header from "./components/Header";
import { Box, Toolbar } from "@mui/material";

import SelectPlanProcess from "./components/SelectPlanProcess";
import SavingPlansList from "./components/SavingPlansList";
import ContactInfo from "./components/ContactInfo";
import PaymentAndLedgerPage from "./components/PaymentAndLedgerPage";
import { App as CapacitorApp } from "@capacitor/app";
// import { SplashScreen } from "@capacitor/splash-screen";
import EditUserInfo from "./components/EditUserInfo";
import SearchCustomer from "./components/SearchCustomer";
import ReportScreen from "./components/ReportScreen";
import SchemeDetailPage from "./components/SchemeDetailPage";

import "@fontsource/beau-rivage";
import APP_CONFIG from "./config/constants";

import PaymentSuccessful from "./components/PaymentSuccessful";
import { Capacitor } from "@capacitor/core";
import { StatusBar, Style as StatusBarStyle } from "@capacitor/status-bar";
import { useSafeAreaTop, useSafeAreaBottom } from "./SafeAreaFile";

import { AuthContext } from "./contexts/AuthContext";
import FilterScreen from "./components/FilterScreen";
// import PhonePePayment from "./components/PhonePePaymentWeb";
import PaymentSuccess from "./components/PaymentSuccess";
import PaymentFailed from "./components/PaymentFailed";
// import checkAppUpdate from "./utils/checkAppUpdate";
import { checkAppUpdate } from "./utils/checkAppUpdate"; // new backend version
import { Browser } from "@capacitor/browser"; // add this
import DigiMetalSchemes from "./components/DigiMetalSchemes";
import BuyMetalScreen from "./components/BuyMetalScreen";
// import { SplashScreen } from "@capacitor/splash-screen";
import SplashScreen from "./components/splashscreen";
import { initPushNotifications } from "./initPushNotifications";
import CategoryProducts from "./components/e-Commerce/CategoryProducts";
import CategoriesPage from "./components/e-Commerce/CategoriesPage";
import CartScreen from "./components/e-Commerce/CartScreen";
import ProductViewer from "./components/e-Commerce/ProductViewer";
import Wishlist from "./components/e-Commerce/Wishlist";
import LandingPage from "./components/e-Commerce/LandingPage";
import MyOrders from "./components/e-Commerce/MyOrders";
import PaymentHistory from "./components/phoepePaymenthistory";
import { PaymentGatewayProvider } from './contexts/PaymentGatewayProvider';
const AppLayout = () => {
  const topInset = useSafeAreaTop();
  const bottomInset = useSafeAreaBottom();
  const isIOS = Capacitor.getPlatform() === "ios";

  const safeAreaTop = topInset;
  const safeAreaBottom = bottomInset;

  const { adminUser, loginRole, isAuthLoading } = useContext(AuthContext);

  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // usePushNotifications();

  useEffect(() => {
    if (!isAuthLoading && !adminUser && location.pathname !== "/") {
      navigate("/", { replace: true }); // force back to login
    }
  }, [adminUser, isAuthLoading]);

// ✅ Separate useEffect for push — cleaner
// useEffect(() => {
//   if (!isAuthLoading && adminUser?.user_id) {
//     initPushNotifications(true).catch((e) => console.error(e));
//   }
// }, [isAuthLoading, adminUser?.user_id]);
const wasAlreadyLoggedIn = useRef(null);

useEffect(() => {
  if (!isAuthLoading && wasAlreadyLoggedIn.current === null) {
    wasAlreadyLoggedIn.current = !!adminUser?.user_id;

    if (wasAlreadyLoggedIn.current) {
      initPushNotifications(true).catch((e) => console.error(e));
      // alert('jghfjhgjf')
    }
  }
}, [isAuthLoading, adminUser?.user_id]); // ✅ needs these deps to react when auth finishes

  useEffect(() => {
    let backHandler;

    CapacitorApp.addListener("backButton", () => {
      const path = location.pathname;
      const destination =
        loginRole === "agent" ? "/searchcustomers" : "/savingplanslist";
      // ✅ After payment - go to dashboard (full reset)
      if (
        path === "/paymentsuccess" ||
        path === "/paymentfailed" ||
        path.startsWith("/schemepay")
      ) {
        navigate(destination, {
          replace: true,
          state: { clearHistory: true },
        });
        return;
      }

      // ✅ On savingplanslist after payment - go to dashboard
      if (path === "/savingplanslist" && location.state?.clearHistory) {
        navigate("/dashboard", { replace: true });
        return;
      }

      // Exit app
      if (path === "/" || path === "/dashboard") {
        CapacitorApp.exitApp();
        return;
      }

      navigate(-1);
    }).then((handler) => {
      backHandler = handler;
    });

    return () => {
      if (backHandler) backHandler.remove();
    };
  }, [location.pathname, location.state, navigate, loginRole]);

  if (isAuthLoading) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: theme.palette.background.default,
          }}
        ></Box>
      </ThemeProvider>
    );
  }

  const isLoginRoute =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/verify-otp" ||
    location.pathname === "/signup" ||
    location.pathname === "/verify-signup-otp";

  const isDashboardRoute = location.pathname === "/dashboard";
  // const [initialCheckDone, setInitialCheckDone] = useState(false);

  if (isLoginRoute) {
    if (adminUser && loginRole && loginRole !== "guest") {
      return <Navigate to="/dashboard" replace />;
    }
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <StoreProvider>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/verify-signup-otp" element={<VerifyOtpPage />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />
            <Route path="/" element={<LoginPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </StoreProvider>
      </ThemeProvider>
    );
  }
  const getDashboardComponent = (themeId) => {
    switch (themeId) {
      case 1:
        return <DashboardPage />;
      case 2:
        return <DashboardPage2 />;
      case 3:
        return <DashboardPage3 />;
      default:
        return <DashboardPage />; // fallback to DashboardPage
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: ["100vh", "-webkit-fill-available"],

          paddingTop: isIOS ? "var(--safe-area-top)" : safeAreaTop,
          paddingBottom: isIOS ? "var(--safe-area-bottom)" : safeAreaBottom,

          paddingLeft: "var(--safe-area-left)",
          paddingRight: "var(--safe-area-right)",
          boxSizing: "border-box",
          overflowX: "hidden",
          backgroundColor: theme.palette.background.default,
        }}
      >
        <Box
          component="header"
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 2000,
            // paddingTop: "var(--safe-area-top)",
            //  paddingTop: isIOS ? "var(--safe-area-top)" : safeAreaTop,

            backgroundColor: theme.palette.background.default,
          }}
        >
          {/* Header */}
          <Header
            isDashboard={isDashboardRoute}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />
        </Box>

        {/* Sidebar */}
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flex: 1,

            mt: "56px",

            mb: "56px",
            px: 2,
            overflowY: "auto",
            overflowX: "hidden",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {/* <Toolbar sx={{ minHeight: "20px" }} /> */}
          <Routes>
            <Route
              path="/dashboard"
              element={getDashboardComponent(APP_CONFIG.THEME_ID)}
            />

            <Route path="/users" element={<UserList />} />
            <Route path="/storemanager" element={<StoreManager />} />
            <Route path="/branchmanager" element={<BranchManager />} />
            <Route path="/storeadmin" element={<StoreAdmin />} />
            <Route path="/smstemplate" element={<SmsTemplateManager />} />
            <Route path="/luckydraw" element={<LuckyDrawManager />} />
            <Route path="/schemereports" element={<SchemeReportsManager />} />
            <Route path="/select-plan/*" element={<SelectPlanProcess />} />
            <Route path="/savingplanslist" element={<SavingPlansList />} />
            <Route path="/contactinfo" element={<ContactInfo />} />
            <Route path="/agentreport" element={<ReportScreen />} />
            <Route
              path="/paymentandledger"
              element={<PaymentAndLedgerPage />}
            />
            <Route
              path="/paymenthistory"
              element={<PaymentHistory />}
            />
            <Route path="/userInfo" element={<EditUserInfo />} />
            <Route path="/searchcustomers" element={<SearchCustomer />} />
            {/* <Route path="/categories" element={<CategoriesPage />} /> */}
            <Route path="*" element={<NotFound />} />
            <Route
              path="/schemepay/:groupCode/:memberCode/:payableAmount/:selectedOption"
              element={<SchemeDetailPage />}
            />
            {/*digi gold route*/}
            <Route
              path="/digi-metal/:metalType"
              element={<DigiMetalSchemes />}
            />
            <Route path="/buy-metal" element={<BuyMetalScreen />} />
            {/* <Route path="/paymentsuccess" element={<PaymentSuccessful />} /> */}
            <Route path="/e-com/categories" element={<LandingPage />} />
            <Route path="/cart" element={<CartScreen />} />
            <Route path="/e-com/product" element={<ProductViewer />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/e-com/my-orders" element={<MyOrders />} />

            {/* <Route path="/pay" element={< PhonePePayment/>} /> */}
            <Route path="/paymentsuccess" element={<PaymentSuccessful />} />
            <Route path="/paymentfailed" element={<PaymentFailed />} />
          </Routes>
        </Box>

        {/* Footer */}

        <Box
          component="footer"
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: theme.zIndex.appBar,
            // paddingBottom: "var(--safe-area-bottom)",
            // paddingTop: safeAreaTop,
            paddingBottom: isIOS ? "var(--safe-area-bottom)" : safeAreaBottom,

            backgroundColor: theme.palette.background.default,
          }}
        >
          <Footer />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

// ─── Force Update — blocks entire app, no way out ────────────────────────────
const ForceUpdateScreen = ({ data, onUpdate }) => {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "32px 24px",
        background: "#ffffff",
        zIndex: 99999,
      }}
    >
      <div style={{ fontSize: 56, marginBottom: 16 }}>🚨</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 12px", color: "#111" }}>
        Update Required
      </h2>
      <p style={{ fontSize: 15, color: "#555", marginBottom: 32, lineHeight: 1.5 }}>
        {data.message}
      </p>
      {data.latest_version && (
        <span
          style={{
            display: "inline-block",
            background: "#f0f0f0",
            borderRadius: 20,
            padding: "4px 14px",
            fontSize: 13,
            color: "#444",
            marginBottom: 28,
          }}
        >
          Latest version: v{data.latest_version}
        </span>
      )}
      <button
        onClick={onUpdate}
        style={{
          width: "100%",
          maxWidth: 320,
          padding: "14px",
          fontSize: 16,
          fontWeight: 600,
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: 12,
          cursor: "pointer",
        }}
      >
        Update Now
      </button>
      {/* No "Later" button — force update blocks the app */}
    </div>
  );
};

// ─── Soft Update — dismissable banner at bottom ───────────────────────────────
const SoftUpdatePopup = ({ data, onUpdate, onDismiss }) => {
  return (
    <>
      {/* semi-transparent backdrop — tappable to dismiss */}
      <div
        onClick={onDismiss}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.4)",
          zIndex: 9998,
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: "#fff",
          borderRadius: "20px 20px 0 0",
          padding: "28px 24px 40px",
          boxShadow: "0 -6px 30px rgba(0,0,0,0.12)",
          zIndex: 9999,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 40, marginBottom: 10 }}>🔔</div>
        <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 700, color: "#111" }}>
          Update Available
        </h3>
        {data.latest_version && (
          <span
            style={{
              display: "inline-block",
              background: "#f0f0f0",
              borderRadius: 20,
              padding: "2px 12px",
              fontSize: 12,
              color: "#555",
              marginBottom: 10,
            }}
          >
            v{data.latest_version}
          </span>
        )}
        <p style={{ fontSize: 14, color: "#666", marginBottom: 24, lineHeight: 1.5 }}>
          {data.message}
        </p>
        <button
          onClick={onUpdate}
          style={{
            width: "100%",
            padding: "13px",
            fontSize: 15,
            fontWeight: 600,
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 12,
            cursor: "pointer",
            marginBottom: 10,
          }}
        >
          Update Now
        </button>
        <button
          onClick={onDismiss}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: 14,
            background: "transparent",
            color: "#999",
            border: "none",
            cursor: "pointer",
          }}
        >
          Maybe Later
        </button>
      </div>
    </>
  );
};

function App() {
  // useEffect(() => {
  //   checkAppUpdate();
  // }, []);

  const [update, setUpdate] = useState(null);
const [softDismissed, setSoftDismissed] = useState(false); // 👈 track dismiss
  useEffect(() => {
    initUpdateCheck();
  }, []);

const initUpdateCheck = async () => {
    const result = await checkAppUpdate();
    // console.log("[AppUpdate] Final result:", result); // see source: backend/fallback
    setUpdate(result);
  };
// ── Opens the correct store on Android and iOS ──────────────────────────
  const handleOpenStore = async () => {
    if (!update?.url) return;
    try {
      await Browser.open({ url: update.url }); // ✅ works on both Android + iOS
    } catch (e) {
      window.open(update.url, "_blank"); // web fallback
    }
  };


  // useEffect(() => {
  //   if (Capacitor.isNativePlatform()) {
  //     StatusBar.setOverlaysWebView({ overlay: false });
  //     StatusBar.setBackgroundColor({ color: "#000000" });
  //     StatusBar.setStyle({ style: StatusBarStyle.Light });
  //   }

  //   const setSafeAreaVariables = () => {
  //     const style = document.documentElement.style;
  //     const vh = window.innerHeight;
  //     const vvh = window.visualViewport?.height || vh;
  //     const navHeight = vh - vvh;

  //     style.setProperty("--safe-area-top", "env(safe-area-inset-top, 24px)");
  //     style.setProperty(
  //       "--safe-area-bottom",
  //       `env(safe-area-inset-bottom, ${navHeight > 0 ? navHeight : 48}px)`,
  //     );
  //     style.setProperty("--safe-area-left", "env(safe-area-inset-left, 0px)");
  //     style.setProperty("--safe-area-right", "env(safe-area-inset-right, 0px)");
  //   };

  //   // Call immediately
  //   setSafeAreaVariables();

  //   // Delayed call to ensure stable layout
  //   const timeout = setTimeout(() => {
  //     setSafeAreaVariables();
  //   }, 100);

  //   // Add listeners
  //   window.addEventListener("resize", setSafeAreaVariables);
  //   window.visualViewport?.addEventListener("resize", setSafeAreaVariables);
  //   window.visualViewport?.addEventListener("scroll", setSafeAreaVariables);

  //   // Clean up everything
  //   return () => {
  //     clearTimeout(timeout);
  //     window.removeEventListener("resize", setSafeAreaVariables);
  //     window.visualViewport?.removeEventListener(
  //       "resize",
  //       setSafeAreaVariables,
  //     );
  //     window.visualViewport?.removeEventListener(
  //       "scroll",
  //       setSafeAreaVariables,
  //     );
  //   };
  // }, []);
 // ── Force update — blocks entire app ────────────────────────────────────
  if (update?.type === "force") {
    return (
      <ForceUpdateScreen
        data={update}
        onUpdate={handleOpenStore}
      />
    );
  }
  return (
     <>
    {/* Soft update popup — only show if not dismissed */}
      {update?.type === "soft" && !softDismissed && (
      <SoftUpdatePopup
        data={update}
        onUpdate={handleOpenStore}
        onDismiss={() => setSoftDismissed(true)}
      />
    )}
    <Router>
      <StoreProvider>
        <AuthProvider>
          <CartWishlistProvider>
            <PaymentGatewayProvider>
              {" "}
              <AppLayout />
            </PaymentGatewayProvider>{" "}
          </CartWishlistProvider>{" "}
        </AuthProvider>
      </StoreProvider>
    </Router>
    </>
  );
}

export default App;
