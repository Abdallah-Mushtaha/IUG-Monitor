import { formatMessageTime, type Message } from "../../../utils/messageUtils";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUserMessage = message.type === "user";

  return (
    <div className={`flex ${isUserMessage ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-xs sm:max-w-md lg:max-w-lg px-4 py-3 rounded-lg ${
          isUserMessage
            ? "bg-blue-600 text-white rounded-bl-none"
            : "bg-gray-100 text-gray-900 rounded-br-none"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm sm:text-base">
          {message.content}
        </p>
        <p
          className={`text-xs mt-2 ${
            isUserMessage ? "text-blue-100" : "text-gray-600"
          }`}
        >
          {formatMessageTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
}
