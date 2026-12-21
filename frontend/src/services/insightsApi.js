import { apiRequest } from "./api.js";

export async function fetchInsights() {
  const response = await apiRequest("/insights");
  return response.data;
}
