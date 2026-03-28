import { useNavigate, useLocation } from "react-router-dom";
import { Plus, MessageSquare, LogOut, X, Settings } from "lucide-react";
import { logoutUser } from "../../api/axios";
import { SessionItem } from "./SidebarParts/SessionItem";
import { NavItem } from "./SidebarParts/NavItem";
import { SidebarSkeleton } from "./SidebarSkeleton";
import { useUser } from "../../hooks/useUser";
import { useDashboardData } from "../../contexts/DashboardContext";
import { useQueryClient } from "@tanstack/react-query";
import { useMemo, useCallback } from "react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNewChat?: () => void;
}

export function Sidebar({ isOpen, onClose, onNewChat }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { user: userData } = useUser();
  const { chatSessions, isLoadingSessions, deleteSession } = useDashboardData();

  const currentSessionId = new URLSearchParams(location.search).get("session");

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

  const handleDelete = useCallback(
    (id: string) => {
      deleteSession(id);
      if (currentSessionId === id) {
        navigate("/dashboard");
      }
    },
    [deleteSession, currentSessionId, navigate],
  );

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
        <div className="md:hidden p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="font-bold text-gray-900">القائمة</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded cursor-pointer"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {userData && (
          <div className="p-4 border-b border-gray-200">
            <NavItem
              to="/Analytical"
              onClick={onClose}
              label={`${userData.firstName} ${userData.lastName}`}
              isActive={isActive("/Analytical")}
              icon={() => (
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {(userData.firstName || "U").substring(0, 2).toUpperCase()}
                </div>
              )}
            />
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => {
              onNewChat?.();
              onClose();
            }}
            className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition mb-4 shadow-sm cursor-pointer"
          >
            <Plus className="w-5 h-5" /> <span>محادثة جديدة</span>
          </button>

          <div className="space-y-1">
            {isLoadingSessions ? (
              <SidebarSkeleton />
            ) : (
              sortedSessions.map((session) => (
                <SessionItem
                  key={session.id}
                  session={session}
                  isSelected={session.id === currentSessionId}
                  onSelect={(id) => {
                    navigate(`/dashboard?session=${id}`);
                    onClose();
                  }}
                  onDelete={() => handleDelete(session.id)}
                />
              ))
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 p-4 space-y-1">
          <NavItem
            to="/dashboard"
            icon={MessageSquare}
            label="لوحة التحكم"
            isActive={isActive("/dashboard")}
            onClick={(e) => {
              e.preventDefault();
              onClose();
              navigate("/dashboard");
            }}
          />
          <NavItem
            to="/settings"
            icon={Settings}
            label="الإعدادات"
            isActive={isActive("/settings")}
            onClick={onClose}
          />
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
          >
            <LogOut className="w-5 h-5" />{" "}
            <span className="font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </aside>
    </>
  );
}
