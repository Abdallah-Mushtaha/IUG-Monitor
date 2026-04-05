import { motion } from "framer-motion";
import { formatMessageTime, type Message } from "../../../utils/messageUtils";
import { TypewriterText } from "./TypewriterText";

interface ChatMessageProps {
  message: Message & { isNew?: boolean };
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  const formatTextContent = (text: string) => {
    const headers = [
      "Summary:",
      "Strengths:",
      "Weaknesses:",
      "Suggestions:",
      "Score:",
      "Features:",
      "Evaluation Method:",
      "AI Agent:",
      "Source:",
      "Related works:",
      "النتيجة:",
      "الملخص:",
      "نقاط القوة:",
      "نقاط الضعف:",
      "التوصيات:",
    ];

    let formatted = text;
    headers.forEach((header) => {
      const regex = new RegExp(`(${header})`, "gi");
      formatted = formatted.replace(regex, "\n\n$1\n");
    });

    return formatted.trim().replace(/\n{3,}/g, "\n\n");
  };

  const displayContent = formatTextContent(message.content);

  return (
    <motion.div
      initial={message.isNew ? { opacity: 0, y: 15 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`flex w-full mb-8 ${isUser ? "justify-end" : "justify-start"}`}
      style={{ direction: "ltr" }}
    >
      <div
        className={`relative max-w-[85%] sm:max-w-[75%] px-6 py-2 transition-all ${
          isUser
            ? "bg-blue-600 text-white rounded-tl-[1.5rem] rounded-br-[1.5rem] ml-auto shadow-sm"
            : "text-gray-700 mr-auto "
        }`}
        style={{
          direction: "ltr",
          textAlign: "start",
          unicodeBidi: "plaintext",
        }}
      >
        <div className="text-sm sm:text-[15px] leading-[1.7] break-words font-normal tracking-wide">
          {isUser ? (
            <span
              className="whitespace-pre-wrap block"
              style={{ unicodeBidi: "plaintext" }}
            >
              {displayContent}
            </span>
          ) : (
            <div
              className="whitespace-pre-wrap"
              style={{ unicodeBidi: "plaintext" }}
            >
              <TypewriterText
                text={displayContent}
                isNew={message.isNew}
                speed={12}
              />
            </div>
          )}
        </div>

        <div
          className={`text-[10px] mt-4 flex items-center gap-2 font-bold tracking-tight ${
            isUser
              ? "justify-start text-blue-100"
              : "justify-start text-slate-400"
          }`}
          style={{ direction: "ltr" }}
        >
          <span>
            {formatMessageTime(message.timestamp || new Date().toISOString())}
          </span>
          {!isUser && (
            <div className="flex items-start gap-2 border-t-2 border-slate-100 py-2 w-25">
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className="text-[9px] bg-white border border-slate-200 px-2 py-0.5 rounded shadow-sm text-slate-500 uppercase">
                Academic AI
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
