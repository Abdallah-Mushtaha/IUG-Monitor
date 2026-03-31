import React, { createContext, useContext, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllSessions, deleteChatSession } from "../api/axios";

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

  const {
    data: chatSessions = [],
    isLoading: isLoadingSessions,
    refetch,
  } = useQuery({
    queryKey: ["sessions"],
    queryFn: getAllSessions,
    select: (data) => data.map((s: any) => ({ ...s, timestamp: s.createdAt })),
    staleTime: 0,
    refetchOnMount: true,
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
      isLoadingSessions,
      fetchSessions: refetch,
      deleteSession: (id: string) => deleteMutation.mutate(id),
    }),
    [chatSessions, isLoadingSessions, refetch, deleteMutation],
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
