import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useUser } from "./useUser";
import { useDashboardData } from "../contexts/DashboardContext";
import { useMutation } from "@tanstack/react-query";
import {
  createChatSession,
  uploadDocument,
  getSessionVersions,
  sendMessageToChat,
  getAccessToken,
} from "../api/axios";
import { deleteChatSession } from "../api/axios";
import { toast } from "react-toastify";

export function useDashboardLogic() {
  const { user } = useUser();
  const { fetchSessions, isLoadingSessions, chatSessions } = useDashboardData();
  const navigate = useNavigate();
  const location = useLocation();

  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const hasAutoOpened = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const handleSelectChat = useCallback(async (sessionId: string) => {
    if (!sessionId) return;
    setCurrentSessionId(sessionId);
    setIsLoadingMessages(true);
    try {
      const versions = await getSessionVersions(sessionId);
      const allMessages = versions.flatMap((v: any) => [
        {
          id: `${v.id}-user`,
          role: "user",
          content: v.extractedText || "محتوى المستند",
          timestamp: v.createdAt,
          isNew: false,
        },
        {
          id: `${v.id}-assistant`,
          role: "assistant",
          content: `النتيجة: ${v.score}\n\nالملخص: ${v.summary}\n\nالتوصيات: ${v.suggestions}`,
          timestamp: v.createdAt,
          isNew: false,
        },
      ]);
      setMessages(allMessages);
    } catch (e) {
      setMessages([]);
      toast.error("فشل في تحميل محادثات هذه الجلسة");
    } finally {
      setIsLoadingMessages(false);
    }
  }, []);

  useEffect(() => {
    const token = getAccessToken();
    if (token) {
      fetchSessions();
    }
  }, [fetchSessions]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sessionId = params.get("session");
    const forceOpen = params.get("openModal") === "true";

    if (sessionId) {
      if (sessionId !== currentSessionId) {
        handleSelectChat(sessionId);
        setIsModalOpen(false);
      }
    } else if (!hasAutoOpened.current || forceOpen) {
      setIsModalOpen(true);
      hasAutoOpened.current = true;
    }
  }, [location.search, handleSelectChat, currentSessionId]);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleStopAction = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const handleDeleteSession = useCallback(
    async (sessionId: string) => {
      try {
        await deleteChatSession(sessionId);
        await fetchSessions();

        if (currentSessionId === sessionId) {
          setCurrentSessionId(null);
          setMessages([]);
          navigate("/dashboard");
        }

        toast.success("تم حذف الجلسة بنجاح");
      } catch (err: any) {
        const status = err.response?.status;
        if (status === 409) {
          toast.error("لا يمكن حذف الجلسة لأنها تحتوي على نسخ عمل.");
        } else if (status === 401) {
          toast.error("انتهت صلاحية الجلسة.");
        } else {
          toast.error("حدث خطأ أثناء الحذف.");
        }
      }
    },
    [currentSessionId, navigate, fetchSessions],
  );

  const newChatMutation = useMutation({
    mutationFn: createChatSession,
    onSuccess: async (serverData) => {
      if (serverData?.id) {
        await fetchSessions();
        navigate(`/dashboard?session=${serverData.id}`);
        setMessages([]);
        setIsModalOpen(false);
      }
    },
  });

  const uploadMutation = useMutation({
    mutationFn: ({ file, sessionId }: { file: File; sessionId: string }) => {
      handleStopAction();
      abortControllerRef.current = new AbortController();
      return uploadDocument(file, sessionId, abortControllerRef.current.signal);
    },
    onSuccess: (_, variables) => {
      handleSelectChat(variables.sessionId);
    },
    onError: (error: any) => {
      if (error.name !== "CanceledError")
        toast.error(
          "حجم الملف يتجاوز الحد المسموح به. يرجى رفع ملف لا يزيد حجمه عن 5 ميجابايت.",
        );
    },
  });

  const chatMutation = useMutation({
    mutationFn: async (newMessage: string) => {
      handleStopAction();
      abortControllerRef.current = new AbortController();
      let payload: any = { message: newMessage };
      if (currentSessionId) {
        const versions = await getSessionVersions(currentSessionId);
        if (versions?.length > 0) {
          payload = {
            sessionId: currentSessionId,
            versionId: versions[versions.length - 1].id,
            message: newMessage,
          };
        }
      }
      return sendMessageToChat(payload, abortControllerRef.current.signal);
    },
    onMutate: (newMessage) => {
      setMessages((prev) => [...prev, { role: "user", content: newMessage }]);
      setInputValue("");
    },
    onSuccess: (aiResponse) => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: aiResponse, isNew: true },
      ]);
    },
  });

  const isActionPending = useMemo(
    () => chatMutation.isPending || uploadMutation.isPending,
    [chatMutation.isPending, uploadMutation.isPending],
  );

  return {
    user,
    chatSessions,
    isModalOpen,
    setIsModalOpen,
    sidebarOpen,
    setSidebarOpen,
    currentSessionId,
    messages,
    isLoading:
      isLoadingSessions ||
      isLoadingMessages ||
      newChatMutation.isPending ||
      isActionPending,
    isChatPending: isActionPending,
    inputValue,
    setMessages,
    setInputValue,
    handleNewChat: (title: string) => newChatMutation.mutate(title),
    handleSendMessage: (e: React.FormEvent) => {
      e.preventDefault();
      if (!inputValue.trim()) return;
      chatMutation.mutate(inputValue);
    },
    handleDeleteSession,
    handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && currentSessionId)
        uploadMutation.mutate({ file, sessionId: currentSessionId });
      e.target.value = "";
    },
    handleSelectChat,
  };
}
