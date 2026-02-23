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
      params: { email },
    });

    if (users.length > 0) {
      const user = users[0];
      if (user.password === password) {
        return user;
      } else {
        throw new Error("كلمة المرور غير صحيحة");
      }
    }

    throw new Error("البريد الإلكتروني غير موجود");
  } catch (error: any) {
    console.error("Login Error:", error); 
    const errorMessage = error.response?.data?.message || error.message || "حدث خطأ ما";
    throw new Error(errorMessage);
  }
};

export const getUserByEmail = async (email: string) => {
  const { data } = await api.get("/users", { params: { email } });
  return data;
};

export const updatePassword = async (userId: string, password: string) => {
  const { data } = await api.patch(`/users/${userId}`, { password });
  return data;
};