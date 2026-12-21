import { apiRequest } from "./api.js";

export async function fetchRecoveryResults() {
  const response = await apiRequest("/recovery-results");
  return response.data;
}

export async function fetchRecoveryResult(id) {
  const response = await apiRequest(
    `/recovery-results/${encodeURIComponent(id)}`,
  );
  return response.data;
}

export async function createRecoveryResult(result) {
  return apiRequest("/recovery-results", {
    method: "POST",
    body: JSON.stringify(result),
  });
}
