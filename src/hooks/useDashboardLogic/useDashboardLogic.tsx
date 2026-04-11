import { useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useUser } from "../useUser";
import { useDashboardData } from "../../contexts/DashboardContext";
import { toast } from "react-toastify";
import { useDashboardStates } from "./useDashboardStates";
import { useDashboardMutations } from "./useDashboardMutations";
import { useDashboardEffects } from "./useDashboardEffects";

export function useDashboardLogic() {
  const { user } = useUser();
  const { fetchSessions, isLoadingSessions, chatSessions } = useDashboardData();
  const navigate = useNavigate();
  const location = useLocation();

  const states = useDashboardStates();

  const mutations = useDashboardMutations({
    ...states,
    fetchSessions,
    navigate,
  });

  useDashboardEffects({
    ...states,
    ...mutations,
    fetchSessions,
    location,
  });

  const isActionPending = useMemo(
    () =>
      mutations.chatMutation.isPending || mutations.uploadMutation.isPending,
    [mutations.chatMutation.isPending, mutations.uploadMutation.isPending],
  );

  return {
    user,
    chatSessions,
    isModalOpen: states.isModalOpen,
    setIsModalOpen: states.setIsModalOpen,
    sidebarOpen: states.sidebarOpen,
    setSidebarOpen: states.setSidebarOpen,
    currentSessionId: states.currentSessionId,
    messages: states.messages,
    isLoading:
      isLoadingSessions ||
      states.isLoadingMessages ||
      mutations.newChatMutation.isPending ||
      isActionPending,
    isChatPending: isActionPending,
    inputValue: states.inputValue,
    setMessages: states.setMessages,
    setInputValue: states.setInputValue,
    handleNewChat: (title: string) => mutations.newChatMutation.mutate(title),
    handleSendMessage: (e: React.FormEvent) => {
      e.preventDefault();
      if (!states.inputValue.trim()) return;
      mutations.chatMutation.mutate(states.inputValue);
    },
    handleDeleteSession: mutations.handleDeleteSession,

    handleFileUpload: (e: React.ChangeEvent<HTMLInputElement> | File) => {
      let file: File | undefined;

      if (e instanceof File) {
        file = e;
      } else if (e && e.target && e.target.files) {
        file = e.target.files[0];
      }

      if (!file) return;

      if (!states.currentSessionId) {
        toast.error("يجب عليك إنشاء جلسة أولاً");
        return;
      }

      mutations.uploadMutation.mutate({
        file: file,
        sessionId: states.currentSessionId,
      });

      if (!(e instanceof File) && e.target) {
        e.target.value = "";
      }
    },
    handleSelectChat: mutations.handleSelectChat,
  };
}
