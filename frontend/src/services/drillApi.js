import { apiRequest } from "./api.js";

export async function fetchDrills() {
  const response = await apiRequest("/drills");
  return response.data;
}

export async function fetchDrill(id) {
  const response = await apiRequest(`/drills/${encodeURIComponent(id)}`);
  return response.data;
}

export async function createDrill(drill) {
  return apiRequest("/drills", {
    method: "POST",
    body: JSON.stringify(drill),
  });
}

export async function updateDrillStatus(id, status) {
  return apiRequest(`/drills/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function fetchActiveServices() {
  const response = await apiRequest("/services");
  return response.data;
}
