import { SidebarToggle } from "../Dashboard/Sidebar/Parts/SidebarToggle";

export const SettingsHeader = ({
  sidebarOpen,
  onToggle,
}: {
  sidebarOpen: boolean;
  onToggle: () => void;
}) => (
  <header className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-gray-900">الإعدادات</h1>
      <SidebarToggle isOpen={sidebarOpen} onClick={onToggle} />
    </div>
  </header>
);
