interface FileStatsProps {
  totalDocuments: number;
  totalReviews: number;
  averageScore: number;
}

export default function FileStats({
  totalDocuments,
  totalReviews,
  averageScore,
}: FileStatsProps) {
  const formattedScore = Math.floor(Number(averageScore));
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <p className="text-gray-600 text-sm font-semibold">إجمالي الجلسات</p>
        <p className="text-3xl font-bold text-blue-600 mt-2">
          {totalDocuments}
        </p>
      </div>
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <p className="text-gray-600 text-sm font-semibold">
          التقييمات المستلمة
        </p>
        <p className="text-3xl font-bold text-blue-600 mt-2">{totalReviews}</p>
      </div>
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <p className="text-gray-600 text-sm font-semibold">متوسط الدرجات</p>
        <p className="text-3xl font-bold text-blue-600 mt-2">
          {averageScore > 0 ? `${formattedScore}%` : "لا توجد تقييمات"}
        </p>
      </div>
    </div>
  );
}
