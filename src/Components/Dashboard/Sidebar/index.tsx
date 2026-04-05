import { useNavigate, useLocation } from "react-router-dom";
import { useUser } from "../../../hooks/useUser";
import { useQueryClient } from "@tanstack/react-query";
import { useMemo, useCallback } from "react";
import { logoutUser } from "../../../services/authService";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarChatList } from "./SidebarChatList";
import { SidebarFooter } from "./SidebarFooter";

export function Sidebar({
  isOpen,
  onClose,
  onNewChat,
  onDeleteChat,
  onSelectChat,
  chatSessions = [],
  currentSessionId,
  isLoading,
}: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { user: userData } = useUser();

  const handleLogout = useCallback(async () => {
    await logoutUser();
    queryClient.clear();
    localStorage.clear();
    navigate("/login");
  }, [navigate, queryClient]);

  const sortedSessions = useMemo(() => {
    return [...chatSessions].sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
  }, [chatSessions]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed right-0 top-0 h-full w-64 bg-gray-50 border-l border-gray-200 z-50 transform transition-transform duration-300 flex flex-col ${isOpen ? "translate-x-0" : "translate-x-full"} md:translate-x-0 md:relative md:z-auto`}
      >
        <SidebarHeader
          isLoading={isLoading}
          userData={userData}
          onClose={onClose}
          isActive={isActive}
        />

        <SidebarChatList
          onNewChat={onNewChat}
          onClose={onClose}
          isLoading={isLoading}
          chatSessions={chatSessions}
          sortedSessions={sortedSessions}
          currentSessionId={currentSessionId}
          onSelectChat={onSelectChat}
          navigate={navigate}
          onDeleteChat={onDeleteChat}
        />

        <SidebarFooter
          isActive={isActive}
          onClose={onClose}
          navigate={navigate}
          handleLogout={handleLogout}
        />
      </aside>
    </>
  );
}
