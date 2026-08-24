import { Box, Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSafeAreaBottom, useSafeAreaTop } from "../SafeAreaFile";
import { Capacitor } from "@capacitor/core";
import theme from "../theme";

const staticFilters = [
  {
    filterName: "Price Range",
    filterOptions: [10000, 20000, 30000, 40000, 50000],
    type: "static",
  },
  {
    filterName: "Jewel Type",
    filterOptions: ["Gold", "Silver", "Platinum", "Diamond", "Bronze"],
    type: "static",
  },
  { filterName: "Gender", filterOptions: ["Male", "Female"], type: "static" },
  { filterName: "Purity", filterOptions: ["22K", "18K"], type: "static" },
  {
    filterName: "Metal",
    filterOptions: ["Gold", "Silver", "Platinum"],
    type: "static",
  },
  {
    filterName: "Weight",
    filterOptions: [5, 10, 15, 20, 25, 30],
    type: "static",
  },
  {
    filterName: "Metal Color",
    filterOptions: ["Yellow", "Rose Gold", "White"],
    type: "static",
  },
];

function FilterScreen({
  onApplyFilters,
  defaultSelectedFilters = {},
  displayFilterScreen,
  itemtypeAndDesigns = [],
}) {
  const topInset = useSafeAreaTop();
  const bottomInset = useSafeAreaBottom();
  const isIOS = Capacitor.getPlatform() === "ios";

  const toPxNumber = (v) =>
    typeof v === "number" ? v : parseInt(String(v).replace(/\D/g, ""), 10) || 0;

  const safeTop = toPxNumber(topInset);
  const safeBottom = toPxNumber(bottomInset);

  const HEADER_HEIGHT = 56;
  const FOOTER_HEIGHT = 56;

  const contentOffset = HEADER_HEIGHT + FOOTER_HEIGHT + safeTop + safeBottom;
  const contentHeight = `calc(100vh - ${contentOffset}px)`;

  const [selectedFilterName, setSelectedFilterName] = useState(null);
  const [selectedFilterOptions, setSelectedFilterOptions] = useState(
    defaultSelectedFilters,
  );

  // Build allFilters dynamically: inject Category and Design after Jewel Type
  const allFilters = React.useMemo(() => {
    // Category filter: options are itemtype ids, labels are itemtype names
    const categoryFilter = {
      filterName: "Category",
      type: "dynamic",
      filterOptions: itemtypeAndDesigns.map((cat) => ({
        id: cat.id,
        label: cat.name,
      })),
    };

    // Design filter: options depend on selected categories
    const selectedCategoryIds = selectedFilterOptions["Category"] || [];

    let designOptions = [];
    if (selectedCategoryIds.length > 0) {
      // Show designs only for selected categories
      designOptions = itemtypeAndDesigns
        .filter((cat) => selectedCategoryIds.includes(cat.id))
        .flatMap((cat) =>
          (cat.designs || []).map((d) => ({ id: d.id, label: d.name })),
        );
    } else {
      // No category selected — show all designs
      designOptions = itemtypeAndDesigns.flatMap((cat) =>
        (cat.designs || []).map((d) => ({ id: d.id, label: d.name })),
      );
    }

    const designFilter = {
      filterName: "Design",
      type: "dynamic",
      filterOptions: designOptions,
    };

    // Insert Category and Design after "Jewel Type"
    const jewlTypeIdx = staticFilters.findIndex(
      (f) => f.filterName === "Jewel Type",
    );
    const result = [...staticFilters];
    result.splice(jewlTypeIdx + 1, 0, categoryFilter, designFilter);
    return result;
  }, [itemtypeAndDesigns, selectedFilterOptions]);

  useEffect(() => {
    if (!selectedFilterName) {
      setSelectedFilterName(allFilters[0]?.filterName || null);
    }
  }, [selectedFilterName, allFilters]);

  // When category selection changes, clear Design selections that no longer belong
  useEffect(() => {
    const selectedCategoryIds = selectedFilterOptions["Category"] || [];
    if (selectedCategoryIds.length === 0) return;

    // Collect valid design ids for selected categories
    const validDesignIds = itemtypeAndDesigns
      .filter((cat) => selectedCategoryIds.includes(cat.id))
      .flatMap((cat) => (cat.designs || []).map((d) => d.id));

    const currentDesigns = selectedFilterOptions["Design"] || [];
    const filteredDesigns = currentDesigns.filter((id) =>
      validDesignIds.includes(id),
    );

    if (filteredDesigns.length !== currentDesigns.length) {
      setSelectedFilterOptions((prev) => ({
        ...prev,
        Design: filteredDesigns,
      }));
    }
  }, [selectedFilterOptions["Category"], itemtypeAndDesigns]);

  // Select multiple filters handler
  const handleAddFilterOptions = (filterName, option) => {
    setSelectedFilterOptions((prev) => {
      const currentOptions = prev[filterName] || [];
      return currentOptions.includes(option)
        ? { ...prev, [filterName]: currentOptions.filter((o) => o !== option) }
        : { ...prev, [filterName]: [...currentOptions, option] };
    });
  };

  // Apply filters handler
  const handleApplyFilters = () => {
    onApplyFilters(selectedFilterOptions);
  };

  // Get current filter's options for rendering
  const currentFilter = allFilters.find(
    (f) => f.filterName === selectedFilterName,
  );

  return (
    <>
      {/* Filters section */}
      <Box sx={{ display: "flex", width: "100%", height: contentHeight }}>
        {/* Filter Names */}
        <Box
          sx={{
            minWidth: "45%",
            height: "100%",
            bgcolor: theme.filterScreen.filterLabelSectionBGCol,
            ml: -2,
            p: 1,
            overflowY: "auto",
          }}
        >
          {allFilters.map((filter, index) => (
            <Box
              key={index}
              sx={{
                mb: 1,
                borderRadius: 0.5,
                bgcolor:
                  selectedFilterName === filter.filterName
                    ? theme.filterScreen.activeFilterNameBGCol
                    : theme.filterScreen.inactiveFilterNameBGCol,
                color:
                  selectedFilterName === filter.filterName
                    ? theme.filterScreen.activeFilterNameTextCol
                    : theme.filterScreen.inactiveFilterNameTextCol,
                px: 2,
                py: 1.5,
                cursor: "pointer",
              }}
              onClick={() => setSelectedFilterName(filter.filterName)}
            >
              {filter.filterName}
              {/* Show count badge if options selected */}
              {(selectedFilterOptions[filter.filterName] || []).length > 0 && (
                <Box
                  component="span"
                  sx={{
                    ml: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: theme.filterScreen.activeFilterOptionBorderCol,
                    color: "#fff",
                    borderRadius: "50%",
                    width: 18,
                    height: 18,
                    fontSize: 11,
                    fontWeight: 700,
                    verticalAlign: "middle",
                  }}
                >
                  {(selectedFilterOptions[filter.filterName] || []).length}
                </Box>
              )}
            </Box>
          ))}
        </Box>

        {/* Filter Options */}
        <Box
          sx={{
            flex: 1,
            height: "100%",
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            p: 1.5,
            overflowY: "auto",
            alignContent: "flex-start",
          }}
        >
          {currentFilter &&
            (() => {
              const isDynamic = currentFilter.type === "dynamic";

              if (isDynamic) {
                // Dynamic filter (Category / Design) — options are {id, label} objects
                return currentFilter.filterOptions.length === 0 ? (
                  <Box
                    sx={{
                      width: "100%",
                      textAlign: "center",
                      mt: 4,
                      color: theme.filterScreen.inactiveFilterNameTextCol,
                      fontSize: 13,
                    }}
                  >
                    {currentFilter.filterName === "Design"
                      ? "Select a category first to see designs"
                      : "No options available"}
                  </Box>
                ) : (
                  currentFilter.filterOptions.map((opt, i) => {
                    const isSelected = (
                      selectedFilterOptions[currentFilter.filterName] || []
                    ).includes(opt.id);

                    return (
                      <Box
                        key={i}
                        sx={{
                          px: 2,
                          py: 1,
                          borderRadius: "999px",
                          border: `1px solid ${
                            isSelected
                              ? theme.filterScreen.activeFilterOptionBorderCol
                              : theme.filterScreen.inactiveFilterOptionBorderCol
                          }`,
                          bgcolor: theme.filterScreen.filterOptionBGCol,
                          cursor: "pointer",
                          fontSize: 13,
                        }}
                        onClick={() =>
                          handleAddFilterOptions(
                            currentFilter.filterName,
                            opt.id,
                          )
                        }
                      >
                        {opt.label}
                      </Box>
                    );
                  })
                );
              } else {
                // Static filter — options are raw values
                return currentFilter.filterOptions.map((filterOption, i) => {
                  const isSelected = (
                    selectedFilterOptions[currentFilter.filterName] || []
                  ).includes(filterOption);

                  return (
                    <Box
                      key={i}
                      sx={{
                        px: 2,
                        py: 1,
                        borderRadius: "999px",
                        border: `1px solid ${
                          isSelected
                            ? theme.filterScreen.activeFilterOptionBorderCol
                            : theme.filterScreen.inactiveFilterOptionBorderCol
                        }`,
                        bgcolor: theme.filterScreen.filterOptionBGCol,
                        cursor: "pointer",
                        fontSize: 13,
                      }}
                      onClick={() =>
                        handleAddFilterOptions(
                          currentFilter.filterName,
                          filterOption,
                        )
                      }
                    >
                      {currentFilter.filterName === "Price Range" && "₹"}
                      {currentFilter.filterName === "Price Range"
                        ? filterOption.toLocaleString("en-IN")
                        : filterOption}
                      {currentFilter.filterName === "Weight" && " gm"}
                    </Box>
                  );
                });
              }
            })()}
        </Box>
      </Box>

      {/* Cancel & Apply button */}
      <Box
        sx={{
          position: "fixed",
          right: 16,
          bottom: `calc(${FOOTER_HEIGHT}px + ${safeBottom}px + 12px)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1.5,
        }}
      >
        {/* Cancel button */}
        <Button
          onClick={() => displayFilterScreen(false)}
          disableRipple
          disableElevation
          variant="text"
          sx={{
            cursor: "pointer",
            color: theme.filterScreen.cancelBtnTextCol,
            px: 1.5,
            py: 1,
            borderRadius: 5,
            backgroundColor: theme.filterScreen.cancelBtnBGCol,
          }}
        >
          Cancel
        </Button>

        {/* Apply button */}
        <Button
          onClick={handleApplyFilters}
          disableRipple
          disableElevation
          variant="text"
          sx={{
            all: "unset",
            cursor: "pointer",
            color: theme.filterScreen.applyBtnTextCol,
            bgcolor: theme.filterScreen.applyBtnBGCol,
            px: 1.5,
            py: 1,
            borderRadius: 5,
          }}
        >
          Apply
        </Button>
      </Box>
    </>
  );
}

export default FilterScreen;
