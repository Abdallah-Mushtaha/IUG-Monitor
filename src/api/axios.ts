import axios from "axios";

export const api = axios.create({
  baseURL: "https://iug-research-monitor.runasp.net/api/v1",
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
  const token = localStorage.getItem("accessToken");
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

    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes("/Auth/login")) {
      
      const refresh = localStorage.getItem("refreshToken");
      if (!refresh) return Promise.reject(error);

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
        const { data } = await axios.post(
          "https://iug-research-monitor.runasp.net/api/v1/Auth/token/refresh",
          JSON.stringify(refresh),
          { 
            headers: { 
              'Content-Type': 'application/json',
              'ngrok-skip-browser-warning': 'true' 
            } 
          }
        );

        const { accessToken, refreshToken: newRefreshToken } = data;
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", newRefreshToken);

        processQueue(null, accessToken);

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);

      } catch (err) {
        processQueue(err, null);
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        if (!window.location.pathname.includes("/login")) {
          window.location.href = "/login";
        }
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);



//  Another Request Oporation


export const signupUser = async (userData: any) => {

  const { data } = await api.post("/Auth/register-student", userData);

  return data;

};



export const loginUser = async (credentials: { email: string; password: any }) => {

  const { data } = await api.post("/Auth/login", {

    email: credentials.email,

    password: credentials.password,

  });

  if (data.accessToken) {

    localStorage.setItem("accessToken", data.accessToken);

    localStorage.setItem("refreshToken", data.refreshToken);

  }

  return data;

};

export const confirmEmail = async (payload: { email: string; token: string }) => {
  const { data } = await api.post("/Auth/confirm-email", payload);
  return data;
};

export const refreshToken = async () => {
  const refresh = localStorage.getItem("refreshToken");
 
  const { data } = await api.post("/Auth/token/refresh", JSON.stringify(refresh), {
    headers: { "Content-Type": "application/json" }
  });
  return data;
};


export const logoutUser = async () => {
  try {
    await api.post("/Auth/logout");
  } catch (error) {
    console.error("Logout request failed", error);
  } finally {
    localStorage.clear();
    sessionStorage.clear();
    
  }
};


export const forgotPassword = async (email: string) => {
  const { data } = await api.post("/Auth/forgot-password", { email: email });
  return data;
};

export const resetPassword = async (resetData: { email: string; token: string; newPassword: string }) => {
  const { data } = await api.post("/Auth/reset-password", {
    email: resetData.email,
    token: resetData.token,
    newPassword: resetData.newPassword
  });
  return data;
};



export const changePassword = async (passwordData: { CurrentPassword: string; NewPassword: string }) => {
  const { data } = await api.post("/Auth/change-password", passwordData);
  return data;
};


export const createChatSession = async (title: string) => {

  const { data } = await api.post("/sessions", JSON.stringify(title), {

    headers: { "Content-Type": "application/json" },

  });

  return data;

};



export const uploadDocument = async (file: File, sessionId: string,signal?: AbortSignal) => {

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

  return data as {

    totalDocuments: number;

    totalReviews: number;

    averageScore: number;

    progress: { date: string; score: number }[];

  };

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

export const sendMessageToChat = async (
  payload: { sessionId?: string; versionId?: string; message: string },
  signal?: AbortSignal
) => {
  const { data } = await api.post(`/sessions/send-message`, payload, {
    headers: { "Content-Type": "application/json" },
    signal
  });
  return data;
};

export const deleteChatSession = async (sessionId: string) => {
  const { data } = await api.delete(`/sessions/${sessionId}`, {
    headers: { "Accept": "text/plain" }
  });
  return data;
};