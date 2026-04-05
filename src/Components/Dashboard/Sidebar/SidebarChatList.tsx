import { Plus } from "lucide-react";
import { SessionItem } from "./Parts/SessionItem";
import { SidebarSkeleton } from "./SidebarSkeleton";

export function SidebarChatList({
  onNewChat,
  onClose,
  isLoading,
  chatSessions,
  sortedSessions,
  currentSessionId,
  onSelectChat,
  navigate,
  onDeleteChat,
}: any) {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <button
        onClick={() => {
          onNewChat?.();
          onClose();
        }}
        className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition mb-4 shadow-sm cursor-pointer"
      >
        <Plus className="w-5 h-5" /> <span>محادثة جديدة</span>
      </button>

      <div className="space-y-1">
        {isLoading && chatSessions.length === 0 ? (
          <SidebarSkeleton />
        ) : (
          <>
            {sortedSessions.length > 0 && (
              <h3 className="font-semibold text-gray-500 text-sm p-3">
                المحادثات السابقة
              </h3>
            )}
            {sortedSessions.map((session: any) => (
              <SessionItem
                key={session.id}
                session={session}
                isSelected={session.id === currentSessionId}
                onSelect={(id: string) => {
                  onSelectChat(id);
                  navigate(`/dashboard?session=${id}`);
                  onClose();
                }}
                onDelete={() => onDeleteChat(session.id)}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
