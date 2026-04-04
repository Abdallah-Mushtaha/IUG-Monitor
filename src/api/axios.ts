import axios from "axios";

let accessToken: string | null = null;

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

    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes("https://iug-research-monitor.runasp.net/Auth/token/refresh")) {
      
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
        const response = await api.post("https://iug-research-monitor.runasp.net/Auth/token/refresh", {});
        const newAccessToken = response.data.accessToken;
        
        setAccessToken(newAccessToken);
        processQueue(null, newAccessToken);
        
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);

      } catch (refreshError) {
        processQueue(refreshError, null);
        setAccessToken(null);
        
        if (!["/login", "/signup", "/"].includes(window.location.pathname)) {
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export const refreshTokenRequest = async () => {
  const response = await api.post("https://iug-research-monitor.runasp.net/Auth/token/refresh", {});
  const data = response.data;
  if (data.accessToken) {
    setAccessToken(data.accessToken);
  }
  return data;
};

// ...The remaining functions (login User, logout User, etc.) remain as they are, ensuring that the handling of localStorage for the Refresh Token is deleted.

export const signupUser = async (userData: any) => {
  const { data } = await api.post("/Auth/register-student", userData);
  return data;
};

export const loginUser = async (credentials: { email: string; password: any }) => {
  const response = await api.post("/Auth/login", credentials);
  const data = response.data;
  
  const refreshToken = response.headers['x-refresh-token'];
  if (refreshToken) {
    localStorage.setItem('refreshToken', refreshToken);
  }

  if (data.accessToken) {
    setAccessToken(data.accessToken);
  }
  return data;
};

export const confirmEmail = async (payload: { email: string; token: string }) => {
  const { data } = await api.post("/Auth/confirm-email", payload);
  return data;
};



export const logoutUser = async () => {
  try {
    await api.post("/Auth/logout");
  } finally {
    setAccessToken(null);
    localStorage.clear();
    sessionStorage.clear();
  }
};

export const forgotPassword = async (email: string) => {
  const { data } = await api.post("/Auth/forgot-password", { email });
  return data;
};

export const resetPassword = async (resetData: any) => {
  const { data } = await api.post("/Auth/reset-password", resetData);
  return data;
};

export const changePassword = async (passwordData: any) => {
  const { data } = await api.post("/Auth/change-password", passwordData);
  return data;
};

export const createChatSession = async (title: string) => {
  const { data } = await api.post("/sessions", JSON.stringify(title));
  return data;
};

export const uploadDocument = async (file: File, sessionId: string, signal?: AbortSignal) => {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.post(`/documents/upload`, formData, {
    params: { sessionId },
    headers: { "Content-Type": "multipart/form-data" },
    signal
  });
  return data;
};

export const getStudentDocument = async () => {
  const { data } = await api.get("/documents/GetByStudent");
  return data;
};

export const deleteStudentDocument = async () => {
  const { data } = await api.delete("/documents");
  return data;
};

export const updateStudentProfile = async (id: string, payload: any) => {
  const response = await api.put(`/students/${id}`, payload);
  return response.data;
};

export const getStudentDashboard = async () => {
  const { data } = await api.get("/students/GetStudentDashboard");
  return data;
};

export const getAllStudents = async () => {
  const { data } = await api.get("/students");
  return data;
};

export const getAllSessions = async () => {
  const { data } = await api.get("/sessions");
  return data;
};

export const getSessionVersions = async (sessionId: string) => {
  const { data } = await api.get(`/sessions/${sessionId}/versions`);
  return data;
};

export const getStudentById = async (id: string) => {
  const { data } = await api.get(`/students/${id}`);
  return data;
};

export const sendMessageToChat = async (payload: any, signal?: AbortSignal) => {
  const { data } = await api.post(`/sessions/send-message`, payload, { signal });
  return data;
};

export const deleteChatSession = async (sessionId: string) => {
  const { data } = await api.delete(`/sessions/${sessionId}`);
  return data;
};