import axios from "axios";

let accessToken: string | null = null;
let navigate: any;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

export const getAccessToken = () => accessToken;

const BASE_URL = "https://iug-research-monitor.runasp.net/api/v1";

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Accept": "application/json",
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers['ngrok-skip-browser-warning'] = 'true';
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes("/Auth/token/refresh")) {
      
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await api.post("/Auth/token/refresh", {});
        const newAccessToken = response.data.accessToken;
        
        setAccessToken(newAccessToken);
        processQueue(null, newAccessToken);
        
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);

    } catch (refreshError) {
  processQueue(refreshError, null);
  setAccessToken(null);

  const currentPath = window.location.pathname;
  const isPublicRoute = 
    currentPath === "/" || 
    currentPath === "/login" || 
    currentPath === "/signup" || 
    currentPath.includes("forgot-password");

  if (!isPublicRoute) {
    if (navigate) {
      navigate("/login");
    } else {
      window.location.href = "/login";
    }
  }

  return Promise.reject(refreshError);
} finally {
  isRefreshing = false;
}
    }

    return Promise.reject(error);
  }
);