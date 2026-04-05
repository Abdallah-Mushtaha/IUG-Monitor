import { api } from "./axiosInstance";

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