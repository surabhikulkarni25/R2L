import { useCallback, useEffect, useState } from "react";
import { fetchDrills } from "../services/drillApi.js";
import {
  createRecoveryResult,
  fetchRecoveryResults,
} from "../services/recoveryResultApi.js";

export default function useRecoveryResults() {
  const [results, setResults] = useState([]);
  const [drills, setDrills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [drillsLoading, setDrillsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [drillsError, setDrillsError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [mutationError, setMutationError] = useState(null);
  const [notice, setNotice] = useState("");

  const refreshResults = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await fetchRecoveryResults();
      setResults(Array.isArray(data) ? data : []);
    } catch (error) {
      setLoadError(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshDrills = useCallback(async () => {
    setDrillsLoading(true);
    setDrillsError(null);
    try {
      const data = await fetchDrills();
      setDrills(Array.isArray(data) ? data : []);
    } catch (error) {
      setDrillsError(error);
    } finally {
      setDrillsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshResults();
    refreshDrills();
  }, [refreshResults, refreshDrills]);

  const submit = useCallback(
    async (values) => {
      setSubmitting(true);
      setMutationError(null);
      setNotice("");
      try {
        await createRecoveryResult(values);
        setNotice("Recovery result recorded successfully.");
        await Promise.all([refreshResults(), refreshDrills()]);
        return true;
      } catch (error) {
        setMutationError(error);
        await refreshDrills();
        return false;
      } finally {
        setSubmitting(false);
      }
    },
    [refreshDrills, refreshResults],
  );

  return {
    results,
    drills,
    loading,
    drillsLoading,
    loadError,
    drillsError,
    submitting,
    mutationError,
    notice,
    setMutationError,
    setNotice,
    refreshResults,
    refreshDrills,
    submit,
  };
}
