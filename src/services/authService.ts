import { api, setAccessToken } from "./axiosInstance";

export const refreshTokenRequest = async () => {
  const response = await api.post("/Auth/token/refresh", {});
  const data = response.data;
  if (data.accessToken) {
    setAccessToken(data.accessToken);
  }
  return data;
};

export const signupUser = async (userData: any) => {
  const { data } = await api.post("/Auth/register-student", userData);
  return data;
};

export const loginUser = async (credentials: { email: string; password: any }) => {
  const response = await api.post("/Auth/login", credentials);
  const data = response.data;
  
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