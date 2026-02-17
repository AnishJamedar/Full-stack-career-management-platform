import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : 'http://localhost:4000/api',
});

export const attachToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export const loginRequest = (data) => api.post('/auth/login', data);
export const listApplications = () => api.get('/applications');
export const createApplicationRequest = (payload) => api.post('/applications', payload);
export const updateApplicationRequest = (id, payload) => api.put(`/applications/${id}`, payload);
export const deleteApplicationRequest = (id) => api.delete(`/applications/${id}`);
export const fetchFunnel = () => api.get('/analytics/funnel');
export const fetchSources = () => api.get('/analytics/sources');

export default api;
