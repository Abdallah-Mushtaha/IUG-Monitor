import { Sidebar } from "../Components/Dashboard/Sidebar";
import ChatHeader from "../Components/Dashboard/ChatHeader";
import MessagesList from "../Components/Dashboard/MessagesList";
import MessageInput from "../Components/Dashboard/MessageInput";
import { useDashboardLogic } from "../hooks/useDashboardLogic";
import { SessionModal } from "../Components/Dashboard/SessionModal";
import { DashboardProvider } from "../contexts/DashboardContext";

function DashboardContent() {
  const {
    user,
    sidebarOpen,
    setSidebarOpen,
    chatSessions,
    messages,
    isModalOpen,
    setIsModalOpen,
    currentSessionId,
    isLoading,
    inputValue,
    setInputValue,
    handleNewChat,
    handleSelectChat,
    handleSendMessage,
    handleDeleteSession,
    handleFileUpload,
  } = useDashboardLogic();

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans" dir="rtl">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        chatSessions={chatSessions}
        onSelectChat={handleSelectChat}
        onNewChat={() => {
          setSidebarOpen(false);
          setIsModalOpen(true);
        }}
        onDeleteChat={handleDeleteSession}
        currentSessionId={currentSessionId}
        isLoading={isLoading}
      />

      <SessionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleNewChat}
        isLoading={isLoading}
      />

      <div className="flex-1 flex flex-col">
        <ChatHeader
          userName={user?.firstName || ""}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 flex flex-col overflow-hidden px-4 sm:px-0">
          <MessagesList
            messages={messages}
            isLoading={isLoading}
            isModalOpen={isModalOpen}
          />
          <MessageInput
            inputValue={inputValue}
            isLoading={isLoading}
            onInputChange={setInputValue}
            onSendMessage={handleSendMessage}
            onFileUpload={handleFileUpload}
          />
        </main>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return <DashboardContent />;
}
