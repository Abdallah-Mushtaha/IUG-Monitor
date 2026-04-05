import { useState, useEffect } from "react";

export const TypewriterText = ({
  text,
  speed = 10,
  isNew = false,
}: {
  text: string;
  speed?: number;
  isNew?: boolean;
}) => {
  const [displayedText, setDisplayedText] = useState(isNew ? "" : text);

  useEffect(() => {
    if (!isNew) {
      setDisplayedText(text);
      return;
    }

    let i = 0;
    const timer = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(timer);
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, isNew]);

  const renderFormattedText = (rawText: string) => {
    const combinedRegex =
      /(\*\*.*?\*\*|^[^\d\n].*?:$|(?<=\s)[^\d\s].*?:(?=\s))/gm;
    const parts = rawText.split(combinedRegex);

    return parts.map((part, index) => {
      if (!part) return null;

      const trimmedPart = part.trim();

      if (part.startsWith("**") && part.endsWith("**")) {
        const cleanText = part.replace(/\*\*/g, "");
        return (
          <span
            key={index}
            className="mx-1 px-1.5 py-0.5 bg-blue-50 border border-blue-100 text-blue-700 rounded font-bold text-[13px] inline-block shadow-sm"
            style={{ direction: "ltr", unicodeBidi: "isolate" }}
          >
            {cleanText}
          </span>
        );
      }

      if (trimmedPart.endsWith(":") && !/^\d+\.$/.test(trimmedPart)) {
        return (
          <span
            key={index}
            className="block mt-5 mb-2 text-blue-700 font-bold text-[16px] border-r-4 border-blue-500 pr-3 pl-3 py-1 bg-blue-50/50 rounded-l-md w-fit ml-auto"
            style={{ direction: "rtl" }}
          >
            {part.replace(/\*\*/g, "")}
          </span>
        );
      }

      return (
        <bdi key={index} className="leading-relaxed">
          {part}
        </bdi>
      );
    });
  };

  return (
    <div
      className="w-full transition-all"
      dir="rtl"
      style={{
        textAlign: "right",
        unicodeBidi: "plaintext",
        whiteSpace: "pre-wrap",
      }}
    >
      {renderFormattedText(displayedText)}
    </div>
  );
};
