import { useState, useMemo, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Plus, MessageSquare, LogOut, X, Settings } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { DeleteModal } from "./SidebarParts/DeleteModal";
import { SessionItem } from "./SidebarParts/SessionItem";
import { NavItem } from "./SidebarParts/NavItem";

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
  const user = useAuth();
  const [deleteState, setDeleteState] = useState<{
    open: boolean;
    id: string | null;
  }>({
    open: false,
    id: null,
  });

  const handleLogout = useCallback(() => {
    localStorage.removeItem("token");
    navigate("/login");
  }, [navigate]);

  const handleNewChatClick = useCallback(() => {
    navigate("/dashboard");
    onNewChat?.();
    onClose();
  }, [navigate, onNewChat, onClose]);

  const sortedSessions = useMemo(() => {
    return [...chatSessions].sort((a, b) => {
      const tA = new Date(a.timestamp).getTime();
      const tB = new Date(b.timestamp).getTime();
      return tB - tA;
    });
  }, [chatSessions]);

  const navLinks = [
    { to: "/dashboard", icon: MessageSquare, label: "لوحة التحكم" },
    { to: "/settings", icon: Settings, label: "الإعدادات" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <DeleteModal
        isOpen={deleteState.open}
        onCancel={() => setDeleteState({ open: false, id: null })}
        onConfirm={() => {
          if (deleteState.id) onDeleteChat?.(deleteState.id);
          setDeleteState({ open: false, id: null });
        }}
      />

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed right-0 top-0 h-full w-64 bg-gray-50 border-l border-gray-200 z-50 transform transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } md:translate-x-0 md:relative md:z-auto`}
      >
        <div className="md:hidden p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="font-bold text-gray-900">القائمة</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {user && (
          <div className="p-4 border-b border-gray-200">
            <NavItem
              to="/portfolio"
              onClick={onClose}
              icon={() => (
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {user.name.substring(0, 2).toUpperCase()}
                </div>
              )}
              label={user.name}
              isActive={isActive("/portfolio")}
            />
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <button
            onClick={handleNewChatClick}
            className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold mb-4 shadow-sm"
          >
            <Plus className="w-5 h-5" />
            <span>محادثة جديدة</span>
          </button>

          {sortedSessions.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-600 uppercase px-2">
                الجلسات السابقة
              </h4>
              <div className="space-y-1">
                {sortedSessions.map((session) => (
                  <SessionItem
                    key={session.id}
                    session={session}
                    onSelect={(id) => {
                      onSelectChat?.(id);
                      onClose();
                    }}
                    onDelete={(id) => setDeleteState({ open: true, id })}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 p-4 space-y-1">
          {navLinks.map((link) => (
            <NavItem
              key={link.to}
              to={link.to}
              icon={link.icon}
              label={link.label}
              isActive={isActive(link.to)}
              onClick={onClose}
            />
          ))}

          <NavItem
            onClick={handleLogout}
            icon={LogOut}
            label="تسجيل الخروج"
            variant="danger"
          />
        </div>
      </aside>
    </>
  );
}
