import { api } from "./axiosInstance";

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

export const getStudentById = async (id: string) => {
  const { data } = await api.get(`/students/${id}`);
  return data;
};

export const getStudentsCount = async () => {
  const { data } = await api.get("/students/GetStudentsCount");
  return data; 
};