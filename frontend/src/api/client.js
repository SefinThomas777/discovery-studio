import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// ---------------------------------------------------------------------------
// Auth interceptor — attach JWT to every request
// ---------------------------------------------------------------------------
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('alaide_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---------------------------------------------------------------------------
// Response interceptor — redirect to login on 401
// ---------------------------------------------------------------------------
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('alaide_token');
      localStorage.removeItem('alaide_user');
      // Redirect to login if not already there
      if (window.location.pathname !== '/login' && window.location.pathname !== '/signup') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ---------------------------------------------------------------------------
// API functions
// ---------------------------------------------------------------------------

export async function createSession(data) {
  const response = await api.post('/api/sessions', {
    data: JSON.stringify(data),
  });
  return response.data;
}

export async function updateSession(id, data) {
  const response = await api.put(`/api/sessions/${id}`, {
    data: JSON.stringify(data),
  });
  return response.data;
}

export async function getSession(id) {
  const response = await api.get(`/api/sessions/${id}`);
  return response.data;
}

export async function getAllSessions() {
  const response = await api.get('/api/sessions');
  return response.data;
}

export async function deleteSession(id) {
  const response = await api.delete(`/api/sessions/${id}`);
  return response.data;
}

export async function generatePDF(id, sessionData) {
  const response = await api.post(
    `/api/generate/pdf/${id || 'inline'}`,
    sessionData || null,
    { responseType: 'blob' },
  );
  return response.data;
}
