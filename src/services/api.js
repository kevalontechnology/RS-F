import axios from 'axios';

// Centralized Axios Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://rs-b.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Attach Auth Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ravi_sales_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle HTTP Error Statuses (400, 401, 403, 404, 500)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response ? error.response.status : null;

    if (status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('ravi_sales_token');
      localStorage.removeItem('ravi_sales_user');
      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = '/login';
      }
    }

    const message = error.response?.data?.message || getErrorMessageByStatus(status);
    return Promise.reject({ status, message, rawError: error });
  }
);

function getErrorMessageByStatus(status) {
  switch (status) {
    case 400: return 'Invalid request format or missing required fields.';
    case 401: return 'Session expired. Please log in again.';
    case 403: return 'You do not have permission to perform this action.';
    case 404: return 'The requested resource was not found.';
    case 409: return 'Conflict: Resource already exists.';
    case 422: return 'Validation failed. Please check form input.';
    case 429: return 'Too many requests. Please try again later.';
    case 500: return 'Server error. Please contact system administrator.';
    default: return 'Network or server connection error.';
  }
}

export default api;
