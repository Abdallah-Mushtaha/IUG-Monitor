import { useEffect } from "react";
import { getAccessToken } from "../../services/axiosInstance";

export function useDashboardEffects(props: any) {
  const {
    fetchSessions,
    location,
    currentSessionId,
    handleSelectChat,
    setIsModalOpen,
    hasAutoOpened,
    abortControllerRef
  } = props;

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
  }, [location.search, handleSelectChat, currentSessionId, setIsModalOpen, hasAutoOpened]);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [abortControllerRef]);
}