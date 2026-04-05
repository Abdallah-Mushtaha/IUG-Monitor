import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createChatSession, getSessionVersions, sendMessageToChat, deleteChatSession } from "../../services/sessionService";
import { uploadDocument } from "../../services/documentService";

export function useDashboardMutations(props: any) {
  const {
    currentSessionId, setCurrentSessionId,
    setMessages, setInputValue,
    setIsModalOpen, abortControllerRef,
    fetchSessions, navigate
  } = props;

const handleSelectChat = useCallback(async (sessionId: string) => {
    if (!sessionId) return;
    setCurrentSessionId(sessionId);
    props.setIsLoadingMessages(true);
    try {
      const versions = await getSessionVersions(sessionId);
      const allMessages = versions.flatMap((v: any) => [
        {
          id: `${v.id}-user`,
          role: "user",
          content: v.extractedText || "محتوى المستند",
          timestamp: v.createdAt || new Date().toISOString(),
          isNew: false,
        },
        {
          id: `${v.id}-assistant`,
          role: "assistant",
          content: `النتيجة: ${v.score}\n\nالملخص: ${v.summary}\n\nنقاط القوة: ${v.strengths}\n\nنقاط الضعف: ${v.weaknesses}\n\nالتوصيات: ${v.suggestions}`,
          timestamp: v.createdAt || new Date().toISOString(), 
          isNew: false,
        },
      ]);
      setMessages(allMessages);
    } catch (e) {
      setMessages([]);
      toast.error("فشل في تحميل محادثات هذه الجلسة");
    } finally {
      props.setIsLoadingMessages(false);
    }
  }, [setCurrentSessionId, setMessages, props.setIsLoadingMessages]);

  const handleStopAction = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, [abortControllerRef]);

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
    [currentSessionId, navigate, fetchSessions, setCurrentSessionId, setMessages],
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
        toast.error("حجم الملف يتجاوز الحد المسموح به. يرجى رفع ملف لا يزيد حجمه عن 5 ميجابايت.");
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
      setMessages((prev: any) => [...prev, { role: "user", content: newMessage }]);
      setInputValue("");
    },
    onSuccess: (aiResponse) => {
      setMessages((prev: any) => [
        ...prev,
        { role: "assistant", content: aiResponse, isNew: true },
      ]);
    },
  });

  return {
    handleSelectChat,
    handleStopAction,
    handleDeleteSession,
    newChatMutation,
    uploadMutation,
    chatMutation
  };
}