import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "./useUser";
import { createChatSession, uploadDocument } from "../api/axios";
import {
  type ChatSession,
  type Message,
  normalizeMessage,
} from "../utils/messageUtils";
import { processUserMessage, processFileUpload } from "../utils/sessionManager";

export function useDashboardLogic() {
  const { user, setCorrectStudentId } = useUser();
  const navigate = useNavigate();
  const isInitialMount = useRef(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleNewChat = useCallback(async () => {
    setIsLoading(true);
    try {
      const serverData = await createChatSession("جلسة جديدة");

      if (serverData && serverData.id) {
        console.log("✅ نجح إنشاء السيشن بنجاح:", serverData);

        if (serverData.studentId) {
          setCorrectStudentId(serverData.studentId);
        }

        const newSession: ChatSession = {
          id: serverData.id,
          title: serverData.title || "جلسة جديدة",
          messages: [],
          timestamp: new Date().toISOString(),
        };

        setChatSessions((prev) => [newSession, ...prev]);
        setCurrentSessionId(newSession.id);
        setMessages([]);
        return newSession.id;
      }
      return null;
    } catch (e) {
      console.error("❌ فشل إنشاء السيشن:", e);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [setCorrectStudentId]);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      navigate("/login");
      return;
    }

    if (isInitialMount.current) {
      handleNewChat();
      isInitialMount.current = false;
    }
  }, [navigate, handleNewChat]);

  return {
    user,
    sidebarOpen,
    setSidebarOpen,
    chatSessions,
    messages,
    isLoading,
    inputValue,
    setInputValue,
    handleNewChat,
    handleSelectChat: (sessionId: string) => {
      const session = chatSessions.find((s) => s.id === sessionId);
      if (session) {
        setCurrentSessionId(sessionId);
        setMessages(session.messages.map(normalizeMessage));
      }
    },
    handleSendMessage: async (e: React.FormEvent) => {
      e.preventDefault();
      if (!inputValue.trim() || !currentSessionId) return;
      const [userMsg, systemMsg] = processUserMessage(inputValue);
      setMessages((prev) => [...prev, userMsg, systemMsg]);
      setInputValue("");
    },
    handleFileUpload: async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files?.length || !currentSessionId) return;
      const file = files[0];
      setIsLoading(true);
      try {
        const serverResponse = await uploadDocument(file, currentSessionId);
        const [fileMsg, respMsg] = processFileUpload(file.name, serverResponse);
        setMessages((prev) => [...prev, fileMsg, respMsg]);
      } catch (error) {
        console.error("❌ File Upload Error:", error);
      } finally {
        setIsLoading(false);
        e.target.value = "";
      }
    },
  };
}
