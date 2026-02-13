export interface Message {
  type: string;
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  timestamp: string;
}

export const normalizeMessage = (message: any): Message => {
  return {
    id: message.id || Date.now().toString(),
    role: message.role || "user",
    content: message.content || "",
    timestamp: message.timestamp || new Date().toISOString(),
  };
};

export const formatMessageTime = (timestamp: string) => {
  try {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("ar-EG", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (e) {
    return timestamp;
  }
};