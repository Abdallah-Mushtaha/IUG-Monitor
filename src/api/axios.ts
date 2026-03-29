import axios from "axios";

// يفضل دائماً وضع الرابط الكامل في Vercel أو استخدام متغيرات البيئة
const BASE_URL = "https://iug-research-monitor.runasp.net/api/v1";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Accept": "application/json",
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

// Interceptor للطلبات
api.interceptors.request.use((config) => {
  // التأكد من أننا في بيئة المتصفح قبل الوصول لـ localStorage
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  
  // مفيد جداً إذا كنت لا تزال تستخدم ngrok في التطوير
  config.headers['ngrok-skip-browser-warning'] = 'true';
  return config;
}, (error) => Promise.reject(error));

// Interceptor للاستجابة
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // التحقق من الخطأ 401 وأنه ليس طلب تسجيل دخول أو محاولة تكرار
    if (
      error.response?.status === 401 && 
      !originalRequest._retry && 
      !originalRequest.url.includes("/Auth/login")
    ) {
      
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

      if (typeof window !== "undefined") {
        const refresh = localStorage.getItem("refreshToken");

        if (!refresh) {
          // إذا لم يوجد توكن تحديث، وجه المستخدم لتسجيل الدخول
          window.location.href = "/login";
          return Promise.reject(error);
        }

        try {
          // استخدام الرابط الكامل وتجنب المسارات المختصرة
          const { data } = await axios.post(
            `${BASE_URL}/Auth/token/refresh`,
            { refreshToken: refresh },
            { headers: { 'ngrok-skip-browser-warning': 'true' } }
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
    }

    return Promise.reject(error);
  }
);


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



export const refreshToken = async () => {

  const refresh = localStorage.getItem("refreshToken");

  const { data } = await api.post("/Auth/token/refresh", { refreshToken: refresh });

  return data;

};



export const logoutUser = async () => {

  try {

    await api.post("/Auth/logout");

  } finally {

    localStorage.clear();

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
export const sendMessageToChat = async (message: string,signal?: AbortSignal) => {
  const { data } = await api.post(`/sessions/send-message`, JSON.stringify(message), {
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