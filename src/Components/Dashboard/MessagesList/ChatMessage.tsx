import { formatMessageTime, type Message } from "../../../utils/messageUtils";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  // Ensure that message.role or message.type contains the username.
  // Here, I used message.role as the leader to form the JSON data I previously sent.
  const isUser = message.role === "user";

  // just for debugging
  // console.log("Message Content:", message.content, "Is User?", isUser);

  return (
    <div
      className={`flex w-full mb-4 ${isUser ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`max-w-[80%] px-4 py-3 shadow-sm ${
          isUser
            ? "bg-blue-600 text-white rounded-2xl rounded-tr-none ml-10"
            : "bg-gray-200 text-gray-800 rounded-2xl rounded-tl-none mr-10"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">
          {message.content}
        </p>

        <p
          className={`text-[10px] mt-1 font-medium ${
            isUser ? "text-blue-100 text-left" : "text-gray-500 text-right"
          }`}
        >
          {formatMessageTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
}
