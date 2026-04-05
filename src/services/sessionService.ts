import { api } from "./axiosInstance";

export const createChatSession = async (title: string) => {
  const { data } = await api.post("/sessions", JSON.stringify(title));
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

export const sendMessageToChat = async (payload: any, signal?: AbortSignal) => {
  const { data } = await api.post(`/sessions/send-message`, payload, { signal });
  return data;
};

export const deleteChatSession = async (sessionId: string) => {
  const { data } = await api.delete(`/sessions/${sessionId}`);
  return data;
};