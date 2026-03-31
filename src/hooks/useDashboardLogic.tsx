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

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token && chatSessions.length === 0) {
      fetchSessions();
    }
  }, [fetchSessions, chatSessions.length]);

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
        if (err.response?.status === 400) {
          toast.error(
            "لا يمكن حذف هذه الجلسة لأنها تحتوي على نسخ مستندات ومسودة عمل.",
          );
        } else {
          toast.error("حدث خطأ أثناء محاولة الحذف.");
        }
      }
    },
    [currentSessionId, navigate, fetchSessions],
  );

  const handleSelectChat = useCallback(async (sessionId: string) => {
    setCurrentSessionId(sessionId);
    setIsLoadingMessages(true);
    try {
      const versions = await getSessionVersions(sessionId);

      const allMessages = versions.flatMap((v: any) => [
        {
          id: `${v.id}-user`,
          role: "user",
          content: v.extractedText || "محتوى المستند المرفوع",
          timestamp: v.createdAt,
          isNew: false,
        },
        {
          id: `${v.id}-assistant`,
          role: "assistant",
          content: `النتيجة: ${v.score}\n\nالملخص: ${v.summary}\n\nنقاط القوة: ${v.strengths}\n\nنقاط الضعف: ${v.weaknesses}\n\nالتوصيات: ${v.suggestions}`,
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
    const params = new URLSearchParams(location.search);
    const sessionId = params.get("session");
    const forceOpen = params.get("openModal") === "true";

    if ((!sessionId && !hasAutoOpened.current) || forceOpen) {
      setIsModalOpen(true);
      hasAutoOpened.current = true;
    }

    if (sessionId && sessionId !== currentSessionId) {
      handleSelectChat(sessionId);
      setIsModalOpen(false);
    }
  }, [location.search, handleSelectChat, currentSessionId]);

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
      abortControllerRef.current = null;
    },
    onError: (error: any) => {
      if (error.name === "CanceledError" || error.message === "canceled") {
        toast.info("تم إلغاء رفع الملف.");
      } else {
        toast.error("حدث خطأ أثناء رفع الملف.");
      }
      abortControllerRef.current = null;
    },
  });

  const chatMutation = useMutation({
    mutationFn: async (newMessage: string) => {
      handleStopAction();
      abortControllerRef.current = new AbortController();

      let payload: any = { message: newMessage };

      if (currentSessionId) {
        try {
          const versions = await getSessionVersions(currentSessionId);

          if (versions && versions.length > 0) {
            const latestVersionId = versions[versions.length - 1].id;

            payload = {
              sessionId: currentSessionId,
              versionId: latestVersionId,
              message: newMessage,
            };
          }
        } catch (err: any) {
          console.error("Failed to fetch versions, sending message only:", err);
          payload = { message: newMessage };
        }
      }

      return sendMessageToChat(payload, abortControllerRef.current.signal);
    },
    onMutate: async (newMessage) => {
      const userMsg = {
        id: Date.now().toString(),
        role: "user",
        content: newMessage,
        timestamp: new Date().toISOString(),
        isNew: false,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInputValue("");
    },
    onSuccess: (aiResponse) => {
      const aiMsg = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse,
        timestamp: new Date().toISOString(),
        isNew: true,
      };
      setMessages((prev) => [...prev, aiMsg]);
      abortControllerRef.current = null;
    },
    onError: (error: any) => {
      if (error.name === "CanceledError" || error.message === "canceled") {
        setMessages((prev) => [
          ...prev,
          {
            id: "cancel-" + Date.now(),
            role: "assistant",
            content: "تم إيقاف توليد الاستجابة.",
            timestamp: new Date().toISOString(),
            isNew: true,
          },
        ]);
      } else {
        toast.error("عذراً، حدث خطأ أثناء إرسال الرسالة.");
      }
      abortControllerRef.current = null;
    },
  });

  const isActionPending = useMemo(
    () => chatMutation.isPending || uploadMutation.isPending,
    [chatMutation.isPending, uploadMutation.isPending],
  );

  const isGlobalLoading = useMemo(
    () =>
      isLoadingSessions ||
      isLoadingMessages ||
      newChatMutation.isPending ||
      isActionPending,
    [
      isLoadingSessions,
      isLoadingMessages,
      newChatMutation.isPending,
      isActionPending,
    ],
  );

  const handleSendMessage = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (isActionPending) {
        handleStopAction();
        return;
      }
      if (!inputValue.trim()) return;
      chatMutation.mutate(inputValue);
    },
    [isActionPending, inputValue, chatMutation, handleStopAction],
  );

  const onFileUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files?.length) return;
      if (!currentSessionId) {
        toast.error("يرجى إنشاء جلسة بحث أولاً لرفع الملفات.");
        if (e.target) e.target.value = "";
        return;
      }
      uploadMutation.mutate({ file: files[0], sessionId: currentSessionId });
      if (e.target) e.target.value = "";
    },
    [currentSessionId, uploadMutation],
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
    isLoading: isGlobalLoading,
    isChatPending: isActionPending,
    inputValue,
    setMessages,
    setInputValue,
    handleNewChat: (title: string) => newChatMutation.mutate(title),
    handleSendMessage,
    handleDeleteSession,
    handleFileUpload: onFileUpload,
    handleSelectChat,
  };
}
