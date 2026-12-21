import { apiRequest } from "./api.js";

export async function fetchServices() {
  const response = await apiRequest("/services");
  return response.data;
}

export async function createService(service) {
  return apiRequest("/services", {
    method: "POST",
    body: JSON.stringify(service),
  });
}

export async function updateService(id, service) {
  return apiRequest(`/services/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(service),
  });
}

export async function archiveService(id) {
  return apiRequest(`/services/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function fetchServiceReadiness(id) {
  const response = await apiRequest(
    `/dashboard/services/${encodeURIComponent(id)}`,
  );
  return response.data;
}
