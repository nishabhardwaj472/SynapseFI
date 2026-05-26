import axios from "axios";

// Create an Axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
  // Ensure cookies (like the HTTP-only JWT) are sent with every cross-origin request
  withCredentials: true, 
});

// Request interceptor to attach Bearer token if stored in local storage
// (Fallback for systems where httpOnly cookies are not viable or cross-domain constraints apply)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle global API errors (like 401 Unauthorized)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("⚠️ [API Client] Request failed:", error.config?.url, error.response?.status);
    
    // If the token expires or is invalid, redirect to login
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      // Optional: window.location.href = "/login";
      // We will handle routing protection via TanStack Router
    }
    return Promise.reject(error);
  }
);

export default api;
