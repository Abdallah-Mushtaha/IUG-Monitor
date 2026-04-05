import { MessageSquare, Settings, LogOut } from "lucide-react";
import { NavItem } from "./Parts/NavItem";

export function SidebarFooter({
  isActive,
  onClose,
  navigate,
  handleLogout,
}: any) {
  return (
    <div className="border-t border-gray-200 p-4 space-y-1">
      <NavItem
        to="/dashboard"
        icon={MessageSquare}
        label="لوحة التحكم"
        isActive={isActive("/dashboard")}
        onClick={(e: any) => {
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
  );
}
