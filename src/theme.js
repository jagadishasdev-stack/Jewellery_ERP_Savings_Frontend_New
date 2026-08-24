

// // import { Favorite } from "@mui/icons-material";
// import { createTheme } from "@mui/material/styles";

// const theme = createTheme({
//   // General
//   typography: {
//     fontFamily: "Inter, sans-serif",
//   },

//   palette: {
//     primary: {
//       main: "#1976d2", // blue
//     },
//     secondary: {
//       main: "#f50057", // pink
//     },
//     success: {
//       main: "#4caf50", // green
//     },
//     danger: {
//       main: "#f44336", // red
//     },
//     neutral: {
//       main: "#64748B", // gray-blue
//       contrastText: "#fff",
//     },
//     background: {
//       default: "#ffff",
//       paper: "#f4f6f8",
//       // default: "#f4f6f8",
//     },
//   },

//   customColors: {
//     sidebarBg: "#111827",
//     footerBg: "#eeeeee",
//     menuHover: "#e0f7fa",
//     planbg: "#f5ebcf",
//   },

//   colors: {
//     primaryHeading: "#500004",
//     subHeading: "#500004",
//     primaryButton: "#B98A46",
//     bordercolor: "#da2222",
//   },

//   // Component Specific
//   // Dashboard screen
//   dashboard: {
//     dashboardScreenBg: "#f5f5f5",
//   },

//   theme2: {
//     favorite: "#fd0059",
//     headerBg: "#FFECCC",
//     productCardBg: "#F8F0DD",
//     notificationBadge: "#996515",
//     secondaryBg: "#FFF7EC",
//     borderCol: "#CECBC7",
//     digiGoldbg: "#FEE498",
//     primaryHeading: "#6e2300ff",
//     offersCardBg: "#571b00ff",
//     secondaryHeading: "#565350",
//     textCol: "#63615fff",
//     textCol2: "#B98A46",
//     digi_card_bg:"linear-gradient(131deg, #e9bc9a 0%, #e9bc9a 50%, #d0a244 100%)",
//     loginBtn: "linear-gradient(90deg, #D6900F 0%, #F1B31F 100%)",
//     productCardGradient: "linear-gradient(90deg, #B16920 0%, #FFDBB6 100%)",
//     gradient: [
//       "linear-gradient(180deg,rgba(243, 172, 75, 1) 0%, rgba(150, 74, 59, 1) 100%);",
//       "linear-gradient(180deg,rgba(151, 73, 188, 1) 0%, rgba(238, 79, 82, 1) 100%);",
//       "linear-gradient(180deg,rgba(47, 179, 172, 1) 0%, rgba(157, 208, 153, 1) 100%);",
//       "linear-gradient(180deg,rgba(51, 122, 199, 1) 0%, rgba(127, 220, 227, 1) 100%);",
//     ],
//     primaryButton: "#d99e14",
//     selectPlan: {
//       primaryBtn:
//         "linear-gradient(141deg,rgba(133, 95, 43, 1) 0%, rgba(216, 168, 100, 1) 80%)",
//     },
//   },

//   // Plans screen
//   plans: {
//     cardBg: "#FFF7EC",
//     cardBorderCol: "#E0CBB6",
//     enrollBtnTxt: "#FFFEFA",
//     gradient:
//       "linear-gradient(90deg,#855F2B , #D8A864, #D8A864, #B07B39, #86602C)",
//     cardBg3: "#d99e14",
//   },

//   // Plan calculation screen
//   calculatePlans: {
//     textCol: "#544E49",
//     mahaBenefitBgc: "#E0A748",
//     investmentBgc: "#ffeee3",
//     amountBg: "#FFF1DE",
//     sliderBarCol: "#F2D7B1",
//     sliderThumbBorderCol: "#C97F24",
//     calculateCardGradient1: "#FEE7E2",
//     calculateCardGradient2: "#FFF8D9",
//     enrollBtnBg: "#B98A46",
//   },

//   // Payment and Ledger screen
//   paymentAndLedger: {
//     payInfoTextCol: "#857D75",

//     payInfoTabSectionBg: "#FFFEFA",

//     payInfoTabColActive: "#B98A46",
//   },

//   // Payment screen
//   paymentScreen: {
//     textColHighlighted: "#500004",
//     amountColHighlighted: "#690B09",
//     textCol: "#544E49",
//     sectionSeparatorLineCol: "#DFDFDF",
//     cardBorder: "#E0CBB6",
//     payBtnBg: "#B98A46",
//     successText: "#5FAC50",
//     warnText: "#FB6129",
//     goldCon: "#d48300",

//     cardBgHighlighted: "#F4DFAC",

//     userInfoCardBg: "#FFF1DE",
//   },

//   // Ledger screen
//   ledger: {
//     primaryTextCol: "#544E49",
//     secondaryTextCol: "#857D75",
//     ledgerListSeparatorLineCol: "#F3E8DD",
//     amountPaidLabelBg: "#E1F9D9",
//     amountPaidLabelTextCol: "#5A804D",
//     downloadIconCol: "#7B61FF",
//   },

//   //Saving contact details
//   savingContactDetails: {
//     primaryTextCol: "#544E49",
//     secondaryTextCol: "#8F6830",
//   },

//   // No saving plans screen
//   noAddedPlans: {
//     textCol: "#544E49",
//     fillCol: "#B07B39",
//     enrollNowCardBgCol: "#FFFBE9",
//     enrollNowCardBorderCol: "#E0CBB6",
//     giftCardSeeMoreTextCol: "#BB212199",
//     trendingCardBgCol: "#FFEFDD",
//   },

//   // Cart screen
//   cartScreen: {
//     activeColor: "#996515",
//     textColor: "#4b0000",
//     connectorLineFallbackColor: "#ddd",
//     circularIconFallbackColor: "#ccc",
//     totalSummaryCardBgCol: "#FFF",
//     totalSummaryCardBoxShadow: "0 -2px 10px rgba(0,0,0,0.08)",
//     proceedToAddressBtnHoverCol: "#7a4b12",
//   },

//   // Cart card
//   cartCard: {
//     cardBgCol: "#FFF",
//     cardBoxShadow: "0 2px 8px rgba(0,0,0,0.08)",
//     itemNameCol: "#222",
//     itemSalePriceCol: "#C97700",
//     itemActualPriceCol: "#aaa",
//     itemQtyContainerBgCol: "#C97700",
//     itemQtyContainerTextCol: "#FFF",
//     itemQtyManagerBgCol: "#FFF",
//     itemQtyManagerTextCol: "#000",
//   },

//   // Categories page
//   categoriesPage: {
//     categoryHeadingCol: "#9F6300",
//     skipCategoryTextCol: "#996515",
//   },

//   // Category product
//   categoryProduct: {
//     searchBarBGCol: "#FFECCC",
//     searchIconFillCol: "#B16920",
//     searchBarBorderCol: "#FFF",
//     searchBarFieldsetCol: "#C1C1C1",
//     filterAndSortIconBorderCol: "#8A8A8A",
//     filterAndSortIconFillCol: "#AA5600",
//     selectedFilterBorderCol: "#E7AD4B",
//     selectedFilterTextCol: "#B57100",
//     noProductTextCol: "#C1C1C1",
//   },

//   // Sort screen
//   sortScreen: {
//     overlayBGCol: "rgba(0, 0, 0, 0.3)",
//     sortSectionBGCol: "rgba(255,255,255,0.8)",
//     sortSectionBoxShadow: "rgba(0,0,0,0.15)",
//     sortSectionHeaderBorderBottomCol: "rgba(0,0,0,0.1)",
//     activeSortOptionBorderCol: "#E7AD4B",
//     inactiveSortOptionBorderCol: "#B7B7B7",
//     activeSortOptionTextCol: "#333",
//   },

//   // Filter screen
//   filterScreen: {
//     filterLabelSectionBGCol: "#EBEBEB",
//     activeFilterNameBGCol: "#FFF",
//     activeFilterNameTextCol: "#AD6C00",
//     inactiveFilterNameBGCol: "#EBEBEB",
//     inactiveFilterNameTextCol: "#000",
//     activeFilterOptionBorderCol: "#E7AD4B",
//     inactiveFilterOptionBorderCol: "#CACACA",
//     filterOptionBGCol: "#FFF",
//     cancelBtnBGCol: "#A83232",
//     cancelBtnTextCol: "#FFF",
//     applyBtnBGCol: "#B16920",
//     applyBtnTextCol: "#FFF",
//   },
// });
// export default theme;


import { Favorite } from "@mui/icons-material";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  // General
  typography: {
    fontFamily: "Inter, sans-serif",
  },

  palette: {
    primary: {
      main: "#1976d2", // blue
    },
    secondary: {
      main: "#f50057", // pink
    },
    success: {
      main: "#4caf50", // green
    },
    danger: {
      main: "#f44336", // red
    },
    neutral: {
      main: "#64748B", // gray-blue
      contrastText: "#fff",
    },
    background: {
      default: "#ffff",
      paper: "#f4f6f8",
      // default: "#f4f6f8",
    },
  },

  customColors: {
    sidebarBg: "#111827",
    footerBg: "#eeeeee",
    menuHover: "#e0f7fa",
    planbg: "#f5ebcf",
  },

  colors: {
    primaryHeading: "#500004",
    subHeading: "#500004",
    primaryButton: "#B98A46",
    bordercolor: "#B98A46",
  },

  // Component Specific
  // Dashboard screen
  dashboard: {
    dashboardScreenBg: "#f5f5f5",
  },

  theme2: {
    favorite: "#fd0059",
    // headerBg: "#FFECCC",
      headerBg: "#280404",
    productCardBg: "#F8F0DD",
    notificationBadge: "#B98A46",
    secondaryBg: "#FFF7EC",
    borderCol: "#CECBC7",
    digiGoldbg: "#FEE498",
    digi_card_bg:"linear-gradient(131deg, #a55417 0%, #651212 50%, #d0a244 100%)",
    primaryHeading: "#6e2300ff",
    offersCardBg: "#571b00ff",
    secondaryHeading: "#565350",
    textCol: "#63615fff",
    textCol2: "#B98A46",
    loginBtn: "linear-gradient(90deg, #D6900F 0%, #F1B31F 100%)",
    productCardGradient: "linear-gradient(90deg, #B16920 0%, #FFDBB6 100%)",
// gradient: [
//   "linear-gradient(180deg, #B22222 0%, #241c0e 100%)",
//   "linear-gradient(180deg, #8B0000 0%, #D4AF37 100%)",  // deep red → gold
//  "linear-gradient(180deg, #c12c2c 0%, #e66300 100%)",  // warm red → bright gold
//   "linear-gradient(180deg, #6E0D0D 0%, #795c1b 100%)",  // dark maroon → soft gold
  
// ],
    gradient: [
      "linear-gradient(180deg,rgba(243, 172, 75, 1) 0%, rgba(150, 74, 59, 1) 100%);",
      "linear-gradient(180deg,rgba(151, 73, 188, 1) 0%, rgba(238, 79, 82, 1) 100%);",
      "linear-gradient(180deg,rgba(47, 179, 172, 1) 0%, rgba(157, 208, 153, 1) 100%);",
      "linear-gradient(180deg,rgba(51, 122, 199, 1) 0%, rgba(127, 220, 227, 1) 100%);",
    ],
    primaryButton: "#d99e14",
    selectPlan: {
      primaryBtn:
        "linear-gradient(141deg,rgba(133, 95, 43, 1) 0%, rgba(216, 168, 100, 1) 80%)",
    },
  },

  // Plans screen
  plans: {
    cardBg: "#FFF7EC",
    cardBorderCol: "#E0CBB6",
    enrollBtnTxt: "#FFFEFA",
    gradient:
      "linear-gradient(90deg,#855F2B , #D8A864, #D8A864, #B07B39, #86602C)",
    cardBg3: "#d99e14",
  },

  // Plan calculation screen
  calculatePlans: {
    textCol: "#544E49",
    mahaBenefitBgc: "#E0A748",
    investmentBgc: "#ffeee3",
    amountBg: "#FFF1DE",
    sliderBarCol: "#F2D7B1",
    sliderThumbBorderCol: "#C97F24",
    calculateCardGradient1: "#FEE7E2",
    calculateCardGradient2: "#FFF8D9",
    enrollBtnBg: "#B98A46",
  },

  // Payment and Ledger screen
  paymentAndLedger: {
    payInfoTextCol: "#857D75",

    payInfoTabSectionBg: "#FFFEFA",

    payInfoTabColActive: "#B98A46",
  },

  // Payment screen
  paymentScreen: {
    textColHighlighted: "#500004",
    amountColHighlighted: "#690B09",
    textCol: "#544E49",
    sectionSeparatorLineCol: "#DFDFDF",
    cardBorder: "#E0CBB6",
    payBtnBg: "#B98A46",
    successText: "#5FAC50",
    warnText: "#FB6129",
    goldCon: "#d48300",

    cardBgHighlighted: "#F4DFAC",

    userInfoCardBg: "#FFF1DE",
  },

  // Ledger screen
  ledger: {
    primaryTextCol: "#544E49",
    secondaryTextCol: "#857D75",
    ledgerListSeparatorLineCol: "#F3E8DD",
    amountPaidLabelBg: "#E1F9D9",
    amountPaidLabelTextCol: "#5A804D",
    downloadIconCol: "#7B61FF",
  },

  //Saving contact details
  savingContactDetails: {
    primaryTextCol: "#544E49",
    secondaryTextCol: "#8F6830",
  },

  // No saving plans screen
  noAddedPlans: {
    textCol: "#544E49",
    fillCol: "#B07B39",
    enrollNowCardBgCol: "#FFFBE9",
    enrollNowCardBorderCol: "#E0CBB6",
    giftCardSeeMoreTextCol: "#BB212199",
    trendingCardBgCol: "#FFEFDD",
  },

  // Cart screen
  cartScreen: {
    activeColor: "#996515",
    textColor: "#4b0000",
    connectorLineFallbackColor: "#ddd",
    circularIconFallbackColor: "#ccc",
    totalSummaryCardBgCol: "#FFF",
    totalSummaryCardBoxShadow: "0 -2px 10px rgba(0,0,0,0.08)",
    proceedToAddressBtnHoverCol: "#7a4b12",
  },

  // Cart card
  cartCard: {
    cardBgCol: "#FFF",
    cardBoxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    itemNameCol: "#222",
    itemSalePriceCol: "#C97700",
    itemActualPriceCol: "#aaa",
    itemQtyContainerBgCol: "#C97700",
    itemQtyContainerTextCol: "#FFF",
    itemQtyManagerBgCol: "#FFF",
    itemQtyManagerTextCol: "#000",
  },

  // Categories page
  categoriesPage: {
    categoryHeadingCol: "#9F6300",
    skipCategoryTextCol: "#996515",
  },

  // Category product
  categoryProduct: {
    searchBarBGCol: "#FFECCC",
    searchIconFillCol: "#B16920",
    searchBarBorderCol: "#FFF",
    searchBarFieldsetCol: "#C1C1C1",
    filterAndSortIconBorderCol: "#8A8A8A",
    filterAndSortIconFillCol: "#AA5600",
    selectedFilterBorderCol: "#E7AD4B",
    selectedFilterTextCol: "#B57100",
    noProductTextCol: "#C1C1C1",
  },

  // Sort screen
  sortScreen: {
    overlayBGCol: "rgba(0, 0, 0, 0.3)",
    sortSectionBGCol: "rgba(255,255,255,0.8)",
    sortSectionBoxShadow: "rgba(0,0,0,0.15)",
    sortSectionHeaderBorderBottomCol: "rgba(0,0,0,0.1)",
    activeSortOptionBorderCol: "#E7AD4B",
    inactiveSortOptionBorderCol: "#B7B7B7",
    activeSortOptionTextCol: "#333",
  },

  // Filter screen
  filterScreen: {
    filterLabelSectionBGCol: "#EBEBEB",
    activeFilterNameBGCol: "#FFF",
    activeFilterNameTextCol: "#AD6C00",
    inactiveFilterNameBGCol: "#EBEBEB",
    inactiveFilterNameTextCol: "#000",
    activeFilterOptionBorderCol: "#E7AD4B",
    inactiveFilterOptionBorderCol: "#CACACA",
    filterOptionBGCol: "#FFF",
    cancelBtnBGCol: "#A83232",
    cancelBtnTextCol: "#FFF",
    applyBtnBGCol: "#B16920",
    applyBtnTextCol: "#FFF",
  },
  
digiTheme: {
  // Gold
  goldAccent: "#b45309",
  goldBadgeBg: "#fef3c7",
  goldBadgeText: "#92400e",
  goldBadgeIcon: "#b45309",
  goldEnrolledBannerBg: "#fef3c7",
  goldEnrolledBannerBorder: "#f59e0b",
  goldEnrolledBannerLabel: "#92400e",
  goldToggleBg: "#fde68a",
  goldToggleBorder: "#f59e0b",
  goldToggleText: "#92400e",
  goldShadow: "#c05e00",

  // Silver
  silverAccent: "#475569",
  silverBadgeBg: "#f1f5f9",
  silverBadgeText: "#334155",
  silverBadgeIcon: "#475569",
  silverEnrolledBannerBg: "#f1f5f9",
  silverEnrolledBannerBorder: "#94a3b8",
  silverEnrolledBannerLabel: "#334155",
  silverToggleBg: "#e2e8f0",
  silverToggleBorder: "#94a3b8",
  silverToggleText: "#1e293b",

  // Common
  rateTextColor: "#37383b",
  purityTextColor: "#9ca3af",
  cardBorder: "#e5e7eb",
  cardBg: "#fff",
  whyInvestIconBg: "#f3f4f6",
  bodyText: "#374151",
  labelText: "#9ca3af",
  dividerColor: "#f3f4f6",
  dialogBg: "rgba(255,255,255,0.6)",
  dialogBorder: "rgba(255,255,255,0.3)",
  backdropBg: "rgba(0,0,0,0.25)",
  closeButtonBg: "rgba(0,0,0,0.06)",
  closeButtonHover: "rgba(0,0,0,0.12)",
  memberHoverBg: "rgba(0,0,0,0.04)",
  disabledBtn: "#d1d5db",
  warningDialogBg: "rgba(255,255,255,0.9)",
},


});
export default theme;
