const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "/api"
).replace(/\/$/, "");

export { API_BASE_URL };

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  const payload = await response.json();

  if (!response.ok) {
    const error = new Error(payload.message || "The API request failed");
    error.status = response.status;
    error.details = payload.details;
    throw error;
  }

  return payload;
}
