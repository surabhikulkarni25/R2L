import { useCallback, useEffect, useState } from "react";
import {
  createDrill as createDrillRequest,
  fetchActiveServices,
  fetchDrills,
  updateDrillStatus as updateDrillStatusRequest,
} from "../services/drillApi.js";

export default function useDrills() {
  const [drills, setDrills] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [servicesError, setServicesError] = useState(null);
  const [mutating, setMutating] = useState(false);
  const [mutationError, setMutationError] = useState(null);
  const [notice, setNotice] = useState("");

  const refreshDrills = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await fetchDrills();
      setDrills(Array.isArray(data) ? data : []);
    } catch (error) {
      setLoadError(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshServices = useCallback(async () => {
    setServicesLoading(true);
    setServicesError(null);
    try {
      const data = await fetchActiveServices();
      setServices(Array.isArray(data) ? data : []);
    } catch (error) {
      setServicesError(error);
    } finally {
      setServicesLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshDrills();
    refreshServices();
  }, [refreshDrills, refreshServices]);

  const schedule = useCallback(
    async (drill) => {
      setMutating(true);
      setMutationError(null);
      setNotice("");
      try {
        await createDrillRequest(drill);
        setNotice("Recovery drill scheduled successfully.");
        await refreshDrills();
        return true;
      } catch (error) {
        setMutationError(error);
        return false;
      } finally {
        setMutating(false);
      }
    },
    [refreshDrills],
  );

  const transition = useCallback(
    async (drill, status) => {
      setMutating(true);
      setMutationError(null);
      setNotice("");
      try {
        await updateDrillStatusRequest(drill._id, status);
        setNotice(`${drill.name} moved to ${status}.`);
        await refreshDrills();
        return true;
      } catch (error) {
        setMutationError(error);
        if (error.status === 409) {
          await refreshDrills();
        }
        return false;
      } finally {
        setMutating(false);
      }
    },
    [refreshDrills],
  );

  return {
    drills,
    services,
    loading,
    servicesLoading,
    loadError,
    servicesError,
    mutating,
    mutationError,
    notice,
    setMutationError,
    setNotice,
    refreshDrills,
    refreshServices,
    schedule,
    transition,
  };
}
