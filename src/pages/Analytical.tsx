import { useState, useEffect } from "react";
import { Sidebar } from "../Components/Dashboard/Sidebar";
import { SidebarToggle } from "../Components/Dashboard/Sidebar/Parts/SidebarToggle";
import FileStats from "../Components/Analytical/FileStats";
import FilesList from "../Components/Analytical/FilesList";
import AnalyticalSkeleton from "../Components/Analytical/AnalyticalSkeleton";
import { getStudentDashboard } from "../services/studentService";
import { useUser } from "../hooks/useUser";
import { useDashboardLogic } from "../hooks/useDashboardLogic/useDashboardLogic";
import { useNavigate } from "react-router-dom";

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

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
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

                <div className="mt-8 bg-gradient-to-br from-gray-50 to-blue-50/30 border border-blue-100/50 rounded-3xl p-6 shadow-sm relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100/20 rounded-full blur-3xl" />

                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                      <span className="text-white text-lg font-bold">⭐</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-md">
                        خارطة الطريق لتوثيق مثالي
                      </h3>
                      <p className="text-[11px] text-gray-500 uppercase tracking-widest">
                        Best Practice Workflow
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6 relative">
                    <div className="absolute right-[11px] top-2 bottom-2 w-0.5 bg-blue-100" />

                    <div className="relative flex gap-4 items-start group">
                      <span className="relative z-10 flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold ring-4 ring-white">
                        1
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-gray-800 mb-1">
                          الرفع الذكي
                        </h4>
                        <p className="text-gray-500 text-[13px] leading-relaxed">
                          ارفع ملفات{" "}
                          <span className="text-blue-600 font-medium">
                            PDF أو Word
                          </span>
                          . يُفضل رفع كل فصل بشكل مستقل لضمان تحليل أدق وأشمل.
                        </p>
                      </div>
                    </div>

                    <div className="relative flex gap-4 items-start group">
                      <span className="relative z-10 flex-shrink-0 w-6 h-6 bg-white border-2 border-blue-600 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold ring-4 ring-white">
                        2
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-gray-800 mb-1">
                          التنظيم والتسمية
                        </h4>
                        <p className="text-gray-500 text-[13px] leading-relaxed">
                          امنح الجلسة{" "}
                          <span className="text-gray-900 font-medium">
                            اسماً واضحاً
                          </span>{" "}
                          عند العودة لها لتسهيل العثور على المسودات المحددة.
                        </p>
                      </div>
                    </div>

                    <div className="relative flex gap-4 items-start group">
                      <span className="relative z-10 flex-shrink-0 w-6 h-6 bg-white border-2 border-blue-600 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold ring-4 ring-white">
                        3
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-gray-800 mb-1">
                          دورة التحسين
                        </h4>
                        <p className="text-gray-500 text-[13px] leading-relaxed">
                          استلم النصائح، طبق التعديلات، ثم{" "}
                          <span className="text-blue-600 font-medium">
                            أعد الرفع
                          </span>{" "}
                          في نفس الجلسة لمراقبة تطور جودة عملك.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-dashed border-gray-200">
                    <div className="flex items-start gap-2 text-amber-700 bg-amber-50/60 p-3 rounded-xl border border-amber-100/50">
                      <span className="text-sm">⚠️</span>
                      <p className="text-[11px] leading-relaxed font-medium">
                        <span className="font-bold">تنويه:</span> كافة الملاحظات
                        والتقييمات مبنية على{" "}
                        <span className="underline decoration-amber-300">
                          تحليل الذكاء الاصطناعي (AI)
                        </span>
                        . هي نتائج استرشادية لمساعدتك، ويرجى مراجعتها وتطبيقها
                        بما يتوافق مع المعايير الأكاديمية.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
