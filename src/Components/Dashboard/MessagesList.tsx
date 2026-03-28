import { useEffect, useRef } from "react";
import type { Message } from "../../utils/messageUtils";
import ChatMessage from "./MessagesList/ChatMessage";
import EmptyChatState from "./MessagesList/EmptyChatState";
import LoadingDots from "./MessagesList/LoadingDots";

interface MessagesListProps {
  messages: Message[];
  isLoading: boolean;
  isModalOpen: boolean;
}

export default function MessagesList({
  messages,
  isLoading,
  isModalOpen,
}: MessagesListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return <EmptyChatState shouldAnimate={!isModalOpen} />;
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-4">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
      {isLoading && <LoadingDots />}
      <div ref={messagesEndRef} />
    </div>
  );
}
