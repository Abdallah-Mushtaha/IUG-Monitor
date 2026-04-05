import { useState, useEffect, lazy, Suspense } from "react";
import { Sidebar } from "../Components/Dashboard/Sidebar";
import { SidebarToggle } from "../Components/Dashboard/Sidebar/Parts/SidebarToggle";
import FileStats from "../Components/Analytical/FileStats";
import FilesList from "../Components/Analytical/FilesList";
import AnalyticalSkeleton from "../Components/Analytical/AnalyticalSkeleton";
import { getStudentDashboard } from "../services/studentService";
import { useUser } from "../hooks/useUser";
import { useDashboardLogic } from "../hooks/useDashboardLogic/useDashboardLogic";
import { useNavigate } from "react-router-dom";

const RoadmapSection = lazy(() =>
  import("../Components/Analytical/RoadmapSection").then((module) => ({
    default: module.RoadmapSection,
  })),
);

export default function Analytical() {
  const { user: userData } = useUser();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const {
    chatSessions,
    handleSelectChat,
    handleDeleteSession,
    currentSessionId,
    isLoading,
  } = useDashboardLogic();

  const [dashboardStats, setDashboardStats] = useState({
    totalSessions: 0,
    totalReviews: 0,
    averageScore: 0,
  });

  useEffect(() => {
    const fetchAnalyticalData = async () => {
      try {
        const data = await getStudentDashboard();
        setDashboardStats({
          totalSessions: data.totalSessions || 0,
          totalReviews: data.totalReviews || 0,
          averageScore: data.averageScore || 0,
        });
        setSessions(data.sessions || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalyticalData();
  }, []);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden" dir="rtl">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        chatSessions={chatSessions}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteSession}
        currentSessionId={currentSessionId}
        isLoading={isLoading}
        onNewChat={() => navigate("/dashboard?openModal=true")}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3 md:py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="text-right flex-1 min-w-0">
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">
                مشروع {userData?.firstName || "..."}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1 truncate">
                متابعة جلسات المراجعة والتقييمات الأكاديمية
              </p>
            </div>
            <div className="shrink-0">
              <SidebarToggle
                isOpen={sidebarOpen}
                onClick={() => setSidebarOpen(!sidebarOpen)}
              />
            </div>
          </div>
        </header>

        <main
          className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <style
            dangerouslySetInnerHTML={{
              __html: `
            main::-webkit-scrollbar {
              display: none;
            }
          `,
            }}
          />

          <div className="max-w-4xl mx-auto">
            {loading ? (
              <AnalyticalSkeleton />
            ) : (
              <>
                <FileStats
                  totalDocuments={dashboardStats.totalSessions}
                  totalReviews={dashboardStats.totalReviews}
                  averageScore={dashboardStats.averageScore}
                />

                <div className="mt-8">
                  <h2 className="text-xl font-black text-gray-800 mb-4 px-1">
                    جلسات المراجعة الحالية
                  </h2>
                  <FilesList sessions={sessions} />
                </div>

                <Suspense
                  fallback={
                    <div className="mt-8 h-40 bg-gray-100 animate-pulse rounded-3xl" />
                  }
                >
                  <RoadmapSection userName={userData?.firstName || ""} />
                </Suspense>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
