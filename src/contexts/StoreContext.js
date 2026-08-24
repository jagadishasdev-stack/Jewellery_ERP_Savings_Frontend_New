import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import APP_CONFIG from "../config/constants";

export const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [storeAssets, setStoreAssets] = useState(null);
  const [storePlans, setStorePlans] = useState([]);
  const [digiGoldPlan, setDigiGoldPlan] = useState(null);
  const [dgGold22Plan, setDgGold22Plan] = useState(null);
  const [dgGold24Plan, setDgGold24Plan] = useState(null);
  const [dgSilverPlan, setDgSilverPlan] = useState(null);
  const STORE_ID = APP_CONFIG.STORE_ID;

  // --- NEW: keep the list of branches from the API ---
  const [branches, setBranches] = useState([]);

  const [plan, setPlan] = useState(null);
  const [Allplan, setAllPlan] = useState([]);
  const [isLoadingPlans, setIsLoadingPlans] = useState(false);

  // Fetch branches once (the data you want to keep, not used for selection)
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL}/api/core/getbranch/${STORE_ID}`,
        );
        setBranches(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch branches:", err);
      }
    };
    if (STORE_ID) fetchBranches();
  }, [STORE_ID]);

  useEffect(() => {
    const fetchStoreData = async () => {
      const BRANCH = APP_CONFIG.BRANCH; // always "NAMA"
      if (!STORE_ID || !BRANCH) {
        console.warn("Missing STORE_ID or BRANCH in APP_CONFIG");
        return;
      }

      try {
        // ---- Fetch Store Assets ----
        const assetsUrl = `${process.env.REACT_APP_API_BASE_URL}/api/auth/store-assets/${STORE_ID}`;
        const assetsRes = await axios.get(assetsUrl);
        setStoreAssets(assetsRes.data.data);

        // ---- Fetch Plans ----
        const plansUrl = `${process.env.REACT_APP_API_BASE_URL}/api/core/getGroups?store_id=${STORE_ID}&branch=${BRANCH}`;
        // const plansUrl = `${process.env.REACT_APP_API_BASE_URL}/api/core/getGroups?store_id=${STORE_ID}`;
        const plansRes = await axios.get(plansUrl);
        const plans = plansRes?.data || [];
        setStorePlans(plans);

        // ---- Extract DigiGold plans ----
        const dgPlan = plans.find((plan) => plan.gold_scheme === "1");
        setDigiGoldPlan(dgPlan || null);

        const extracted = plans.reduce(
          (acc, p) => {
            if (p.gold_scheme === "1") {
              const name = p.code?.toUpperCase();
              if (name === "DIGIG22") acc.gold22 = p;
              if (name === "DIGIG24") acc.gold24 = p;
              if (name === "DIGIS") acc.silver = p;
            }
            return acc;
          },
          { gold24: null, gold22: null, silver: null },
        );

        setDgGold22Plan(extracted.gold22);
        setDgGold24Plan(extracted.gold24);
        setDgSilverPlan(extracted.silver);
      } catch (err) {
        console.error("Failed to load store data:", err);
        setStoreAssets(null);
        setStorePlans([]);
        setDigiGoldPlan(null);
        setDgGold22Plan(null);
        setDgGold24Plan(null);
        setDgSilverPlan(null);
      }
    };

    fetchStoreData();
  }, [STORE_ID]);

  const fetchUserPlan = async (userInfo) => {
    if (!userInfo) return;
    setIsLoadingPlans(true);
    const { STORE_ID, BRANCH } = APP_CONFIG;
    // const url = `${process.env.REACT_APP_API_BASE_URL}/api/core/member-with-group?idAndGroup=${userInfo.mobile}&storeID=${STORE_ID}&branch=${BRANCH}`;
    const url = `${process.env.REACT_APP_API_BASE_URL}/api/core/member-with-group?idAndGroup=${userInfo.mobile}&storeID=${STORE_ID}`;

    try {
      const { data } = await axios.get(url);
      if (data.length === 0) {
        setPlan([]);
        setAllPlan([]);
      } else {
        const latestPlan = data.reduce((latest, current) =>
          new Date(current.member_created_at) >
          new Date(latest.member_created_at)
            ? current
            : latest,
        );
        setPlan(latestPlan);
        setAllPlan(data);
      }
    } catch (err) {
      console.error("Failed to fetch plans:", err);
      setPlan([]);
    } finally {
      setIsLoadingPlans(false);
    }
  };

  return (
    <StoreContext.Provider
      value={{
        storeAssets,
        storePlans,
        digiGoldPlan,
        dgGold22Plan,
        dgGold24Plan,
        dgSilverPlan,
        branches, // <-- the fetched branches list
        plan,
        Allplan,
        setAllPlan,
        fetchUserPlan,
        isLoadingPlans,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
