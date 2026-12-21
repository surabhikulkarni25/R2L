import { useEffect, useState } from "react";
import {
  fetchDashboardOverview,
  fetchInsights,
  fetchRecoveryResults,
} from "../services/dashboardApi.js";

function useResource(fetcher) {
  const [resource, setResource] = useState({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;

    fetcher()
      .then((data) => {
        if (active) setResource({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (active) setResource({ data: null, loading: false, error });
      });

    return () => {
      active = false;
    };
  }, [fetcher]);

  return resource;
}

export default function useDashboardData() {
  const overview = useResource(fetchDashboardOverview);
  const results = useResource(fetchRecoveryResults);
  const insights = useResource(fetchInsights);

  return { overview, results, insights };
}
