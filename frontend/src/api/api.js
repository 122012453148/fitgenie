import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// ─── Request interceptor — attach JWT token ───────────────────────────────
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('fitgenie_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Response interceptor — handle 401 globally ──────────────────────────
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('fitgenie_token');
      localStorage.removeItem('fitgenie_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── Auth ─────────────────────────────────────────────────────────────────
export const authAPI = {
  register:       (data) => API.post('/auth/register', data),
  login:          (data) => API.post('/auth/login', data),
  getMe:          ()     => API.get('/auth/me'),
  changePassword: (data) => API.put('/auth/change-password', data),
};

// ─── Profile ──────────────────────────────────────────────────────────────
export const profileAPI = {
  create:     (data) => API.post('/profile', data),
  update:     (data) => API.put('/profile', data),
  get:        ()     => API.get('/profile'),
  getMetrics: ()     => API.get('/profile/metrics'),
};

// ─── Plan ─────────────────────────────────────────────────────────────────
export const planAPI = {
  generate: () => API.post('/plan/generate'),
  get:      () => API.get('/plan'),
  getToday: () => API.get('/plan/today'),
};

// ─── Progress ─────────────────────────────────────────────────────────────
export const progressAPI = {
  log:     (data) => API.post('/progress', data),
  getAll:  ()     => API.get('/progress'),
  weekly:  ()     => API.get('/progress/weekly'),
  stats:   ()     => API.get('/progress/stats'),
  delete:  (id)   => API.delete(`/progress/${id}`),
};

// ─── AI ───────────────────────────────────────────────────────────────────
export const aiAPI = {
  chat:       (message) => API.post('/ai/chat', { message }),
  getSuggest: ()        => API.get('/ai/suggest'),
};

// ─── Admin ────────────────────────────────────────────────────────────────
export const adminAPI = {
  getStats:       ()       => API.get('/admin/stats'),
  getUsers:       (page)   => API.get(`/admin/users?page=${page}`),
  getUserById:    (id)     => API.get(`/admin/users/${id}`),
  toggleActive:   (id)     => API.put(`/admin/users/${id}/toggle`),
  updateRole:     (id, role) => API.put(`/admin/users/${id}/role`, { role }),
  deleteUser:     (id)     => API.delete(`/admin/users/${id}`),
};

export default API;
