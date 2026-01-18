import { useState, useEffect } from "react";
import { LOCAL_MISSIONS } from "../data/missions";
import { fetchLiveMissions } from "../services/isroApi";
import type { Mission } from "../types";

export const useIsroData = () => {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState<"LOCAL" | "LIVE">("LOCAL");

  useEffect(() => {
    const loadData = async () => {
      try {
        const liveData = await fetchLiveMissions();
        setMissions(liveData);
        setDataSource("LIVE");
      } catch (err) {
        // Fallback to local data on error
        setMissions(LOCAL_MISSIONS);
        setDataSource("LOCAL");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { missions, loading, dataSource };
};
