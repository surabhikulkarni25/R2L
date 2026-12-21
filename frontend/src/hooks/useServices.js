import { useCallback, useEffect, useState } from "react";
import {
  archiveService,
  createService,
  fetchServices,
  updateService,
} from "../services/serviceApi.js";

export default function useServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [mutationError, setMutationError] = useState(null);
  const [notice, setNotice] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await fetchServices();
      setServices(Array.isArray(data) ? data : []);
    } catch (error) {
      setLoadError(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const save = useCallback(
    async (service, id) => {
      setSaving(true);
      setMutationError(null);
      setNotice("");
      try {
        if (id) {
          await updateService(id, service);
          setNotice("Service updated successfully.");
        } else {
          await createService(service);
          setNotice("Service created successfully.");
        }
        await refresh();
        return true;
      } catch (error) {
        setMutationError(error);
        return false;
      } finally {
        setSaving(false);
      }
    },
    [refresh],
  );

  const archive = useCallback(
    async (service) => {
      setSaving(true);
      setMutationError(null);
      setNotice("");
      try {
        await archiveService(service._id);
        setNotice(`${service.name} was archived.`);
        await refresh();
        return true;
      } catch (error) {
        setMutationError(error);
        return false;
      } finally {
        setSaving(false);
      }
    },
    [refresh],
  );

  return {
    services,
    loading,
    loadError,
    saving,
    mutationError,
    notice,
    setMutationError,
    setNotice,
    refresh,
    save,
    archive,
  };
}
