import React from "react";
import { MessageSquare, Trash2 } from "lucide-react";

interface SessionItemProps {
  session: { id: string; title: string; timestamp: string };
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export const SessionItem = React.memo(
  ({ session, onSelect, onDelete }: SessionItemProps) => (
    <div className="group relative">
      <button
        onClick={() => onSelect(session.id)}
        className="w-full text-right p-3 pl-10 rounded-lg hover:bg-gray-200 transition text-sm text-gray-700 font-medium truncate border border-transparent cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="truncate">{session.title}</span>
        </div>
        <span className="text-[10px] text-gray-400 mr-6 mt-1">
          {session.timestamp}
        </span>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(session.id);
        }}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  ),
);
