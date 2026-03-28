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

  return <span className="whitespace-pre-wrap">{displayedText}</span>;
};
