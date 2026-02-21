import { useState, useEffect, useCallback } from "react";
import { useAuth } from "./useAuth";
import {
  normalizeMessage,
  type ChatSession,
  type Message,
} from "../utils/messageUtils";
import {
  loadSessions,
  saveSessionOnServer,
  deleteSessionFromServer,
  addNewSession,
  updateSessionMessages,
  processUserMessage,
  processFileUpload,
} from "../utils/sessionManager";

export function useDashboardLogic() {
  const user = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleNewChat = useCallback(async (uid: string) => {
    const newSession = addNewSession(uid);
    setChatSessions((prev) => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
    setMessages([]);
    await saveSessionOnServer(newSession, uid);
    return newSession;
  }, []);

  useEffect(() => {
    if (!user) return;

    const initDashboard = async () => {
      try {
        const existingSessions = await loadSessions(user.id);

        if (existingSessions && existingSessions.length > 0) {
          setChatSessions(existingSessions);
          const lastSession = existingSessions[0];
          setCurrentSessionId(lastSession.id);
          setMessages(lastSession.messages.map(normalizeMessage));
        } else {
          const newSession = addNewSession(user.id);
          setChatSessions([newSession]);
          setCurrentSessionId(newSession.id);
          setMessages([]);
          await saveSessionOnServer(newSession, user.id);
        }
      } catch (error) {
        console.error(error);
      }
    };

    initDashboard();
  }, [user]);

  const handleSelectChat = (sessionId: string) => {
    const session = chatSessions.find((s) => s.id === sessionId);
    if (session) {
      setCurrentSessionId(sessionId);
      setMessages(session.messages.map(normalizeMessage));
    }
  };

  const handleDeleteChat = async (sessionId: string) => {
    try {
      await deleteSessionFromServer(sessionId);
      const updatedSessions = chatSessions.filter((s) => s.id !== sessionId);
      setChatSessions(updatedSessions);

      if (currentSessionId === sessionId) {
        if (updatedSessions.length > 0) {
          handleSelectChat(updatedSessions[0].id);
        } else if (user) {
          handleNewChat(user.id);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !currentSessionId || !user) return;

    const [userMsg, systemMsg] = processUserMessage(inputValue);
    const updatedMsgs = [...messages, userMsg];

    setMessages(updatedMsgs);
    setInputValue("");
    setIsLoading(true);

    setTimeout(async () => {
      const finalMsgs = [...updatedMsgs, systemMsg];
      setMessages(finalMsgs);
      setIsLoading(false);

      const title = userMsg.content.substring(0, 20) + "...";
      const updatedSessions = updateSessionMessages(
        chatSessions,
        currentSessionId,
        finalMsgs,
        title,
      );
      setChatSessions(updatedSessions);

      const session = updatedSessions.find((s) => s.id === currentSessionId);
      if (session) await saveSessionOnServer(session, user.id);
    }, 1000);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length || !currentSessionId || !user) return;

    const [fileMsg, respMsg] = processFileUpload(files[0].name);
    const updatedMsgs = [...messages, fileMsg];
    setMessages(updatedMsgs);
    setIsLoading(true);

    setTimeout(async () => {
      const finalMsgs = [...updatedMsgs, respMsg];
      setMessages(finalMsgs);
      setIsLoading(false);

      const updatedSessions = updateSessionMessages(
        chatSessions,
        currentSessionId,
        finalMsgs,
        files[0].name,
      );
      setChatSessions(updatedSessions);

      const session = updatedSessions.find((s) => s.id === currentSessionId);
      if (session) await saveSessionOnServer(session, user.id);
    }, 1500);
  };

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
    handleSelectChat,
    handleDeleteChat,
    handleSendMessage,
    handleFileUpload,
  };
}
