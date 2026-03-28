import FileItem from "./FileItem";

interface Session {
  sessionId: string;
  title: string;
  versionsCount: number;
  reviewsCount: number;
  averageScore: number;
}

interface FilesListProps {
  sessions: Session[];
  onDeleteSession?: (id: string) => void; // إضافة ? لجعلها اختيارية
}

export default function FilesList({ sessions }: FilesListProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
        <h2 className="text-xl font-black text-gray-900">سجل جلسات المراجعة</h2>
      </div>

      <div className="divide-y divide-gray-100">
        {sessions.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl opacity-40">📂</span>
            </div>
            <p className="text-gray-400 font-medium">
              لا توجد جلسات مراجعة مسجلة حالياً
            </p>
          </div>
        ) : (
          sessions.map((session) => (
            <FileItem key={session.sessionId} session={session} />
          ))
        )}
      </div>
    </div>
  );
}
