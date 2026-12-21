import { apiRequest } from "./api.js";

export async function fetchDashboardOverview() {
  const response = await apiRequest("/dashboard/overview");
  return response.data;
}

export async function fetchRecoveryResults() {
  const response = await apiRequest("/recovery-results");
  return response.data;
}

export async function fetchInsights() {
  const response = await apiRequest("/insights");
  return response.data;
}
