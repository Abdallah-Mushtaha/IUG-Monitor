import { api } from "../services/api";
import type { ChatSession, Message } from "./messageUtils";

export const loadSessions = async (userId: string): Promise<ChatSession[]> => {
  try {
    const { data } = await api.get(`/sessions?userId=${userId}`);
    return data;
  } catch (e) {
    console.error("Error loading sessions", e);
    return [];
  }
};

export const saveSessionOnServer = async (session: ChatSession, userId: string) => {
  try {
    let exists = false;
    try {
      const check = await api.get(`/sessions/${session.id}`);
      if (check.data) exists = true;
    } catch {
      exists = false;
    }

    if (exists) {
      await api.put(`/sessions/${session.id}`, { ...session, userId });
    } else {
      await api.post(`/sessions`, { ...session, userId });
    }
  } catch (e) {
    console.error("Error saving session", e);
  }
};

export const deleteSessionFromServer = async (sessionId: string) => {
  try {
    await api.delete(`/sessions/${sessionId}`);
  } catch (e) {
    console.error("Error deleting session", e);
  }
};

export const addNewSession = (userId: string): ChatSession => {
  return {
    id: Date.now().toString(),
    title: "جلسة جديدة",
    messages: [],
    timestamp: new Date().toLocaleString("ar-EG"),
  };
};

export const updateSessionMessages = (
  sessions: ChatSession[],
  sessionId: string,
  messages: Message[],
  title?: string
): ChatSession[] => {
  return sessions.map((s) => {
    if (s.id === sessionId) {
      return { ...s, messages, title: title || s.title };
    }
    return s;
  });
};

export const processUserMessage = (content: string): [Message, Message] => {
  const userMessage: Message = {
    id: Date.now().toString(),
    role: "user",
    content,
    timestamp: new Date().toISOString(),
  };

  const systemMessage: Message = {
    id: (Date.now() + 1).toString(),
    role: "assistant",
    content: `تحليل النظام: لقد استقبلت رسالتك "${content}" وجاري العمل عليها.`,
    timestamp: new Date().toISOString(),
  };

  return [userMessage, systemMessage];
};

export const processFileUpload = (fileName: string): [Message, Message] => {
  const fileMessage: Message = {
    id: Date.now().toString(),
    role: "user",
    content: `تم رفع ملف: ${fileName}`,
    timestamp: new Date().toISOString(),
  };

  const responseMessage: Message = {
    id: (Date.now() + 1).toString(),
    role: "assistant",
    content: `تم استلام ملف "${fileName}" بنجاح.`,
    timestamp: new Date().toISOString(),
  };

  return [fileMessage, responseMessage];
};