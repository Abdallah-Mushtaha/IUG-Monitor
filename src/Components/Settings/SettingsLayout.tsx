import { useState } from "react";
import { Sidebar } from "../Dashboard/Sidebar";
import { SettingsHeader } from "./SettingsHeader";

export default function SettingsLayout({ children }: any) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden" dir="rtl">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <SettingsHeader
          sidebarOpen={isSidebarOpen}
          onToggle={() => setSidebarOpen((prev) => !prev)}
        />

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}
