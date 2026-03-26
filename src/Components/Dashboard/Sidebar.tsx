import { useState, useMemo, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Plus, MessageSquare, LogOut, X, Settings } from "lucide-react";
import { logoutUser } from "../../api/axios";
import { SessionItem } from "./SidebarParts/SessionItem";
import { NavItem } from "./SidebarParts/NavItem";
import { useUser } from "../../hooks/useUser";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  chatSessions?: Array<{ id: string; title: string; timestamp: string }>;
  onNewChat?: () => void;
  onSelectChat?: (sessionId: string) => void;
  onDeleteChat?: (sessionId: string) => void;
}

export function Sidebar({
  isOpen,
  onClose,
  chatSessions = [],
  onNewChat,
  onSelectChat,
  onDeleteChat,
}: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user: userData } = useUser();

  const handleLogout = useCallback(async () => {
    await logoutUser();
    navigate("/login");
  }, [navigate]);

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
        <div className="md:hidden p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="font-bold text-gray-900">القائمة</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>
        {userData && (
          <div className="p-4 border-b border-gray-200">
            <NavItem
              to="/Analytical"
              onClick={onClose}
              label={userData.firstName + " " + userData.lastName || "المستخدم"}
              isActive={isActive("/Analytical")}
              icon={() => (
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {(userData.firstName || "U").substring(0, 2).toUpperCase()}
                </div>
              )}
            />
          </div>
        )}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <button
            onClick={() => {
              onNewChat?.();
              onClose();
            }}
            className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition mb-4 shadow-sm"
          >
            <Plus className="w-5 h-5" /> <span>محادثة جديدة</span>
          </button>
          <div className="space-y-1">
            {sortedSessions.map((session) => (
              <SessionItem
                key={session.id}
                session={session}
                onSelect={(id) => {
                  onSelectChat?.(id);
                  onClose();
                }}
                onDelete={onDeleteChat}
              />
            ))}
          </div>
        </div>
        <div className="border-t border-gray-200 p-4 space-y-1">
          <NavItem
            to="/dashboard"
            icon={MessageSquare}
            label="لوحة التحكم"
            isActive={isActive("/dashboard")}
            onClick={onClose}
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
            className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />{" "}
            <span className="font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </aside>
    </>
  );
}
