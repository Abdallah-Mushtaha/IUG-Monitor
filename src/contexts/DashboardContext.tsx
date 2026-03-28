import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import { getAllSessions } from "../api/axios";

interface DashboardContextType {
  chatSessions: any[];
  isLoadingSessions: boolean;
  fetchSessions: () => Promise<void>;
  deleteSession: (id: string) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined,
);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [chatSessions, setChatSessions] = useState<any[]>([]);
  const [isLoadingSessions, setIsLoadingSessions] = useState(true);

  const fetchSessions = useCallback(async () => {
    setIsLoadingSessions(true);
    try {
      const data = await getAllSessions();
      const formatted = data.map((s: any) => ({
        ...s,
        timestamp: s.createdAt,
      }));
      setChatSessions(formatted);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingSessions(false);
    }
  }, []);

  const deleteSession = useCallback((id: string) => {
    setChatSessions((prev) => prev.filter((session) => session.id !== id));
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) fetchSessions();
  }, [fetchSessions]);

  const value = useMemo(
    () => ({
      chatSessions,
      isLoadingSessions,
      fetchSessions,
      deleteSession,
    }),
    [chatSessions, isLoadingSessions, fetchSessions, deleteSession],
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export const useDashboardData = () => {
  const context = useContext(DashboardContext);
  if (!context)
    throw new Error("useDashboardData must be used within DashboardProvider");
  return context;
};
