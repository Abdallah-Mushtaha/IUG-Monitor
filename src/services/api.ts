import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

//  adding token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

//  signupUser
export const signupUser = async (userData: unknown) => {
  const { data } = await api.post("/users", userData);
  return data;
};

//  loginUser
export const loginUser = async ({ email, password }: { email: string; password: string }) => {
  try {
    const { data: users } = await api.get("/users", {
      params: { email, password },
    });

    if (users.length > 0) {
      return users[0];
    }

    throw new Error("البريد الإلكتروني أو كلمة المرور غير صحيحة");
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || "حدث خطأ ما";
    throw new Error(errorMessage);
  }
};