import { SidebarToggle } from "./Sidebar/Parts/SidebarToggle";

interface ChatHeaderProps {
  userName: string;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export default function ChatHeader({
  userName,
  sidebarOpen,
  onToggleSidebar,
}: ChatHeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3 md:py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">
            أهلًا {userName}
          </h1>
          <p className="text-gray-600 text-[12px] sm:text-sm mt-0.5 sm:mt-1 truncate">
            خلينا نتابع العمل على مشروعك خطوة بخطوة.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
            <span className="text-sm font-semibold text-blue-700">
              IUG Research Monitor
            </span>
          </div>
          <SidebarToggle isOpen={sidebarOpen} onClick={onToggleSidebar} />
        </div>
      </div>
    </header>
  );
}
