import { Sidebar } from "../Components/Dashboard/Sidebar";
import ChatHeader from "../Components/Dashboard/ChatHeader";
import MessagesList from "../Components/Dashboard/MessagesList";
import MessageInput from "../Components/Dashboard/MessageInput";
import { useDashboardLogic } from "../hooks/useDashboardLogic";
import { useUser } from "../hooks/useUser";

export default function Dashboard() {
  const { user: userData } = useUser();

  const {
    sidebarOpen,
    setSidebarOpen,
    chatSessions,
    messages,
    isLoading,
    inputValue,
    setInputValue,
    handleNewChat,
    handleSelectChat,
    handleSendMessage,
    handleFileUpload,
  } = useDashboardLogic();

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans" dir="rtl">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        chatSessions={chatSessions}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeleteChat={() => {}}
      />
      <div className="flex-1 flex flex-col">
        <ChatHeader
          userName={userData?.firstName || ""}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 flex flex-col overflow-hidden px-4 sm:px-0">
          <MessagesList messages={messages} isLoading={isLoading} />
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
