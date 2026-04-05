import { useState, useRef } from "react";

export function useDashboardStates() {
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const hasAutoOpened = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  return {
    currentSessionId, setCurrentSessionId,
    messages, setMessages,
    isLoadingMessages, setIsLoadingMessages,
    inputValue, setInputValue,
    isModalOpen, setIsModalOpen,
    sidebarOpen, setSidebarOpen,
    hasAutoOpened,
    abortControllerRef
  };
}