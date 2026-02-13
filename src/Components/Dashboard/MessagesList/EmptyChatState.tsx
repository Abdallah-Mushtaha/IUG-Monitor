export default function EmptyChatState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center py-12">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
        <span className="text-3xl">💬</span>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-2">
        ابدأ محادثة جديدة
      </h3>
      <p className="text-gray-600 max-w-sm">
        يمكنك رفع ملفاتك أو طرح أسئلة حول مشروعك للحصول على تقييم أكاديمي بناء
      </p>
    </div>
  );
}
