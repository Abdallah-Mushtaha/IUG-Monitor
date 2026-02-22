import { useState, useEffect, useMemo } from "react";
import { Sidebar } from "../Components/Dashboard/Sidebar";
import { SidebarToggle } from "../Components/Dashboard/SidebarParts/SidebarToggle";
import { useAuth } from "../hooks/useAuth";
import FileStats from "../Components/Portfolio/FileStats";
import FilesList from "../Components/Portfolio/FilesList";
import type { FileItemProps } from "../Components/Portfolio/FileItem";

export default function Portfolio() {
  const user = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [files, setFiles] = useState<FileItemProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserFiles = async () => {
      if (!user) return;
      try {
        const response = await fetch(`/api/files/${user.id}`);
        if (response.ok) {
          const data = await response.json();
          setFiles(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserFiles();
  }, [user]);

  const handleDeleteFile = async (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const stats = useMemo(() => {
    return {
      totalVersions: files.reduce((sum, f) => sum + (f.version || 0), 0),
      totalFeedback: files.filter((f) => f.feedback).length,
      totalFiles: files.length,
    };
  }, [files]);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden" dir="rtl">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3 md:py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="text-right flex-1 min-w-0">
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">
                مشروع {user?.name || "..."}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1 truncate">
                إدارة الملفات والتقييمات الأكاديمية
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
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <>
                <FileStats {...stats} />
                <div className="mt-8">
                  <FilesList files={files} onDeleteFile={handleDeleteFile} />
                </div>
                <div className="mt-8 bg-blue-600 rounded-2xl p-6 text-white shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">💡</span>
                    <h3 className="font-bold text-lg">نصيحة تعليمية</h3>
                  </div>
                  <p className="text-blue-50 text-sm leading-relaxed opacity-90">
                    استمر في رفع تحديثات مشروعك. نظامنا يحلل كل إصدار لتقديم
                    توجيهات مخصصة تساعدك في الوصول للنتيجة النهائية المثالية.
                  </p>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
