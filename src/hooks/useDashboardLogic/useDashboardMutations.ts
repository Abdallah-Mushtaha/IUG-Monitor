import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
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

  const formatAiResponse = (data: any) => {
    if (!data || typeof data !== 'object') return data;
    const target = data.review ? data.review : data;
    const parts = [];

    if (target.score) parts.push(`Score: ${target.score}%`);
    if (target.summary) parts.push(`Summary:\n${target.summary}`);

    if (Array.isArray(target.strengths) && target.strengths.length > 0) {
      parts.push(`Strengths:\n${target.strengths.map((s: string) => `• ${s}`).join('\n')}`);
    }

    if (Array.isArray(target.weaknesses) && target.weaknesses.length > 0) {
      parts.push(`Weaknesses:\n${target.weaknesses.map((w: string) => `• ${w}`).join('\n')}`);
    }

    if (Array.isArray(target.suggestions) && target.suggestions.length > 0) {
      parts.push(`Suggestions:\n${target.suggestions.map((s: string) => `• ${s}`).join('\n')}`);
    }

    if (Array.isArray(target.sections) && target.sections.length > 0) {
      parts.push(`Sections:`);
      target.sections.forEach((sec: any) => {
        parts.push(`Title: ${sec.title}\nKey Takeaways: ${sec.keyTakeaways}\nImpact: ${sec.impact}\nCategory: ${sec.category}`);
        if (Array.isArray(sec.changes)) {
          sec.changes.forEach((chg: any) => {
            parts.push(`Type: ${chg.type}`);
            if (chg.original) parts.push(`Original: ${chg.original}`);
            if (chg.improved) parts.push(`Improved: ${chg.improved}`);
            if (chg.reason) parts.push(`Reason: ${chg.reason}`);
          });
        }
      });
    }

    return parts.length > 0 ? parts.join('\n\n') : (data.extractedText || "");
  };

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
          content: v.extractedText || "Document Content",
          timestamp: v.createdAt || new Date().toISOString(),
          isNew: false,
        },
        {
          id: `${v.id}-assistant`,
          role: "assistant",
          content: formatAiResponse(v),
          timestamp: v.createdAt || new Date().toISOString(),
          isNew: false,
        },
      ]);
      setMessages(allMessages);
    } catch (e) {
      setMessages([]);
      toast.error("عذراً، تعذر تحميل الرسائل حالياً. يرجى المحاولة مرة أخرى.");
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
        toast.success("تم الحذف بنجاح");
      } catch (err: any) {
        toast.error("حدث خطأ أثناء الحذف، يرجى المحاولة مرة أخرى");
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
    onMutate: (variables) => {
      const tempId = Date.now().toString();
      setMessages((prev: any) => [
        ...prev,
        {
          id: `${tempId}-user`,
          role: "user",
          content: variables.file.name,
          timestamp: new Date().toISOString(),
          isNew: true,
        },
      ]);
      return { tempId };
    },
    onSuccess: (aiResponse) => {
      setMessages((prev: any) => [
        ...prev,
        { 
            id: `${Date.now()}-assistant`,
            role: "assistant", 
            content: formatAiResponse(aiResponse), 
            isNew: true,
            timestamp: new Date().toISOString()
        },
      ]);
      fetchSessions();
    },
    onError: (error: any) => {
      if (error.name === "CanceledError") return;
      if (error.response?.status === 400) {
        toast.error("لا يمكن رفع ملف حجمه أكبر من 5 ميجابايت (حوالي 10 صفحات)");
      } else {
        toast.error("فشل رفع الملف، يرجى المحاولة مرة أخرى");
      }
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
      setMessages((prev: any) => [...prev, { role: "user", content: newMessage, timestamp: new Date().toISOString() }]);
      setInputValue("");
    },
    onSuccess: (aiResponse) => {
      setMessages((prev: any) => [
        ...prev,
        { role: "assistant", content: formatAiResponse(aiResponse), isNew: true, timestamp: new Date().toISOString() },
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