import { SidebarToggle } from "./SidebarParts/SidebarToggle";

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
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            مرحبًا {userName}، من أين نبدأ؟
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            كيف يمكنني مساعدتك اليوم؟
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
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
