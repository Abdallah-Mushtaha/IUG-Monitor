import { useState } from "react";
import { Sidebar } from "../Dashboard/Sidebar/index";
import { SettingsHeader } from "./SettingsHeader";
import { useDashboardLogic } from "../../hooks/useDashboardLogic/useDashboardLogic";
import { useNavigate } from "react-router-dom";

export default function SettingsLayout({ children }: any) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const {
    chatSessions,
    handleSelectChat,
    handleDeleteSession,
    currentSessionId,
    isLoading,
  } = useDashboardLogic();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden" dir="rtl">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
        chatSessions={chatSessions}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteSession}
        currentSessionId={currentSessionId}
        isLoading={isLoading}
        onNewChat={() => navigate("/dashboard?openModal=true")}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <SettingsHeader
          sidebarOpen={isSidebarOpen}
          onToggle={() => setSidebarOpen((prev) => !prev)}
        />

        <div
          className="flex-1 overflow-y-auto p-4 md:p-8"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <style
            dangerouslySetInnerHTML={{
              __html: `
            div::-webkit-scrollbar {
              display: none;
            }
          `,
            }}
          />
          <div className="max-w-4xl mx-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}
