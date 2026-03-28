export default function AnalyticalSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-32 bg-gray-200 rounded-2xl border border-gray-100 shadow-sm"
          ></div>
        ))}
      </div>

      <div className="px-1">
        <div className="h-7 bg-gray-200 rounded-md w-48 mb-4"></div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
          <div className="h-6 bg-gray-200 rounded w-32"></div>
        </div>

        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="px-6 py-5 border-b border-gray-100 last:border-0 flex justify-between items-center"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>

              <div className="space-y-2.5">
                <div className="h-4 bg-gray-200 rounded w-40"></div>
                <div className="flex gap-3">
                  <div className="h-3 bg-gray-100 rounded w-16"></div>
                  <div className="h-3 bg-gray-100 rounded w-16"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-16 h-12 bg-gray-200 rounded-lg"></div>
              <div className="w-5 h-5 bg-gray-100 rounded-full hidden sm:block"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="h-32 bg-gray-200 rounded-2xl w-full opacity-60"></div>
    </div>
  );
}
