import { apiClient } from "./apiClient.js";

/**
 * Calls to the /api/graduates endpoints.
 *
 * Example:
 *   getAll: () => apiClient.get("/graduates"),
 */
export const graduateService = {
  getAll: () => apiClient.get("/graduates"),
  getOne: (graduateId) => apiClient.get(`/graduates/${graduateId}`),
  create: (graduate) => apiClient.post("/graduates", graduate),
  update: (graduateId, graduate) =>
    apiClient.put(`/graduates/${graduateId}`, { graduate }),
  delete: (graduateId) => apiClient.delete(`/graduates/${graduateId}`),
};
