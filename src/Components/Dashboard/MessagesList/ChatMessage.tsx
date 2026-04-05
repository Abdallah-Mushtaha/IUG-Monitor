import { motion } from "framer-motion";
import { formatMessageTime, type Message } from "../../../utils/messageUtils";
import { TypewriterText } from "./TypewriterText";
import React from "react";

interface ChatMessageProps {
  message: Message & { isNew?: boolean };
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  const isFileResponse =
    !isUser &&
    (message.content.includes("Summary:") ||
      message.content.includes("Score:") ||
      message.content.includes("Extracted Text:") ||
      message.content.includes("File Content:"));

  const renderContentWithTailwind = (text: string) => {
    const knownHeaders = [
      "Summary:",
      "Strengths:",
      "Weaknesses:",
      "Suggestions:",
      "Score:",
      "Sections:",
      "Title:",
      "Key Takeaways:",
      "Impact:",
      "Category:",
      "Type:",
      "Original:",
      "Improved:",
      "Reason:",
      "Extracted Text:",
      "خطوات تحليل الكود:",
      "خطوات تحسين الضعف:",
      "أدوات وتقنيات:",
      "النتائج المتوقعة:",
    ];

    const combinedRegex = /(\*\*.*?\*\*|^.*?:$|.*?:(?=\s))/gm;
    const parts = text.split(combinedRegex);

    return parts.map((part, index) => {
      if (!part) return null;

      if (
        part.trim().endsWith(":") ||
        knownHeaders.some((h) => part.trim().includes(h))
      ) {
        let headerStyles = "text-blue-700 bg-blue-50 border-blue-500";

        if (part.toLowerCase().includes("impact:")) {
          const nextText = text.toLowerCase();
          if (nextText.includes("high"))
            headerStyles = "text-red-700 bg-red-50 border-red-500";
          else if (nextText.includes("medium"))
            headerStyles = "text-orange-700 bg-orange-50 border-orange-500";
          else if (nextText.includes("low"))
            headerStyles = "text-green-700 bg-green-50 border-green-500";
        }

        return (
          <span
            key={index}
            className={`block mt-5 mb-2 font-bold text-sm uppercase tracking-wide px-3 py-1 rounded-md w-fit border-l-4 shadow-sm ${headerStyles} ${isFileResponse ? "ml-0 mr-auto" : ""}`}
          >
            {part.replace(/\*\*/g, "").trim()}
          </span>
        );
      }

      if (part.startsWith("**") && part.endsWith("**")) {
        const cleanText = part.replace(/\*\*/g, "");
        return (
          <span
            key={index}
            className="inline-block mx-1 px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-md font-mono text-[13px] font-bold shadow-sm"
          >
            {cleanText}
          </span>
        );
      }

      return (
        <span key={index} className="whitespace-pre-wrap leading-relaxed">
          {part}
        </span>
      );
    });
  };

  return (
    <motion.div
      initial={message.isNew ? { opacity: 0, y: 15 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`flex w-full mb-8 ${isUser ? "justify-end" : "justify-start"}`}
      style={{ direction: "ltr" }}
    >
      <div
        className={`relative max-w-[88%] sm:max-w-[80%] px-6 py-4 transition-all overflow-y-auto ${
          isUser
            ? "bg-blue-600 text-white rounded-tl-[1.5rem] rounded-br-[1.5rem] ml-auto shadow-md"
            : isFileResponse
              ? "text-gray-800 mr-auto border border-gray-200 bg-white rounded-tr-[2rem] rounded-bl-[2rem] shadow-sm text-left"
              : "text-gray-800 mr-auto rounded-tr-[1.5rem] rounded-bl-[1.5rem]"
        }`}
        style={{
          direction: isFileResponse ? "ltr" : "ltr",
          textAlign: isFileResponse ? "left" : "start",
          unicodeBidi: isFileResponse ? "normal" : "plaintext",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <style
          dangerouslySetInnerHTML={{
            __html: `div::-webkit-scrollbar { display: none; }`,
          }}
        />
        <div
          className={`text-[14px] sm:text-[15px] leading-[1.8] break-words font-normal ${
            isUser
              ? "text-white text-right"
              : isFileResponse
                ? "text-slate-700 text-left"
                : "text-slate-700"
          }`}
          style={{
            direction: isFileResponse ? "ltr" : "inherit",
            textAlign: isFileResponse ? "left" : "inherit",
          }}
        >
          {isUser ? (
            <span className="whitespace-pre-wrap block text-white">
              {message.content}
            </span>
          ) : (
            <div className={`block ${isFileResponse ? "text-left" : ""}`}>
              {message.isNew ? (
                <TypewriterText
                  text={message.content}
                  isNew={message.isNew}
                  speed={10}
                />
              ) : (
                renderContentWithTailwind(message.content)
              )}
            </div>
          )}
        </div>

        <div
          className={`text-[10px] mt-4 flex items-center gap-3 font-bold ${
            isUser
              ? "justify-end text-blue-100"
              : "justify-start text-slate-400"
          }`}
        >
          <span className="opacity-80">
            {formatMessageTime(message.timestamp)}
          </span>
          {!isUser && (
            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-[9px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full uppercase tracking-tighter border border-blue-100">
                Academic AI
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
