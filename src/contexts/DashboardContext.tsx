import React, { createContext, useContext, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllSessions, deleteChatSession } from "../services/sessionService";
import { getAccessToken } from "../services/axiosInstance";
import { useAuth } from "../hooks/useAuth";

interface DashboardContextType {
  chatSessions: any[];
  isLoadingSessions: boolean;
  fetchSessions: () => void;
  deleteSession: (id: string) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined,
);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const { user, loading: authLoading } = useAuth();
  const token = getAccessToken();

  const {
    data: chatSessions = [],
    isLoading: isLoadingSessions,
    refetch,
  } = useQuery({
    queryKey: ["sessions", token],
    queryFn: getAllSessions,
    select: (data) => data.map((s: any) => ({ ...s, timestamp: s.createdAt })),
    enabled: !!token && !authLoading,
    staleTime: 1000 * 60 * 5,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteChatSession,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sessions"] });
    },
  });

  const value = useMemo(
    () => ({
      chatSessions,
      isLoadingSessions: isLoadingSessions || authLoading,
      fetchSessions: refetch,
      deleteSession: (id: string) => deleteMutation.mutate(id),
    }),
    [chatSessions, isLoadingSessions, authLoading, refetch, deleteMutation],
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
