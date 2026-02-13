interface FileStatsProps {
  totalFiles: number;
  totalVersions: number;
  totalFeedback: number;
}

export default function FileStats({
  totalFiles,
  totalVersions,
  totalFeedback,
}: FileStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <p className="text-gray-600 text-sm font-semibold">إجمالي الملفات</p>
        <p className="text-3xl font-bold text-blue-600 mt-2">{totalFiles}</p>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <p className="text-gray-600 text-sm font-semibold">
          الإصدارات المرفوعة
        </p>
        <p className="text-3xl font-bold text-blue-600 mt-2">{totalVersions}</p>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <p className="text-gray-600 text-sm font-semibold">
          التقييمات المستلمة
        </p>
        <p className="text-3xl font-bold text-blue-600 mt-2">{totalFeedback}</p>
      </div>
    </div>
  );
}
