import api from "./api";

export const reportService = {
  async getReports(params = {}) {
    const { data } = await api.get("/reports", { params });
    return data;
  },

  async getReport(id) {
    const { data } = await api.get(`/reports/${id}`);
    return data.report;
  },

  async createReport(formData) {
    const { data } = await api.post("/reports", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return data.report;
  },

  async updateReport(id, payload) {
    const isFormData = payload instanceof FormData;
    const { data } = await api.put(`/reports/${id}`, payload, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {}
    });
    return data.report;
  },

  async deleteReport(id) {
    await api.delete(`/reports/${id}`);
  },

  async upvoteReport(id) {
    const { data } = await api.post(`/reports/${id}/upvote`);
    return data.report;
  },

  async getAnalytics() {
    const { data } = await api.get("/reports/analytics/summary");
    return data;
  }
};
