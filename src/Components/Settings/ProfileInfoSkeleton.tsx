import React from "react";

export default function ProfileInfoSkeleton() {
  return (
    <section className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden mb-8 animate-pulse">
      <div className="p-6 md:p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50/30">
        <div className="space-y-3 w-full md:w-auto text-right">
          <div className="h-6 bg-gray-200 rounded-lg w-40 mr-0 ml-auto md:ml-0"></div>
          <div className="h-3 bg-gray-100 rounded-md w-64 mr-0 ml-auto md:ml-0"></div>
        </div>
        <div className="h-11 bg-gray-200 rounded-2xl w-full md:w-36"></div>
      </div>

      <div
        className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10"
        dir="rtl"
      >
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-2xl flex-shrink-0"></div>
            <div className="space-y-3 w-full">
              <div className="h-3 bg-gray-100 rounded-md w-20"></div>
              <div className="h-4 bg-gray-200 rounded-md w-3/4"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-8 py-5 bg-gray-50/30 border-t border-gray-50">
        <div className="h-3 bg-gray-100 rounded-md w-56 mr-0 ml-auto"></div>
      </div>
    </section>
  );
}
