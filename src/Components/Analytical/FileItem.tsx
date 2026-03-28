import { FileText, Star, Layers, ChevronLeft } from "lucide-react";

interface Session {
  sessionId: string;
  title: string;
  versionsCount: number;
  reviewsCount: number;
  averageScore: number;
}

interface FileItemProps {
  session: Session;
}

export default function FileItem({ session }: FileItemProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-600 bg-emerald-50 border-emerald-100";
    if (score >= 75) return "text-blue-600 bg-blue-50 border-blue-100";
    return "text-amber-600 bg-amber-50 border-amber-100";
  };

  return (
    <div className="group px-6 py-5 hover:bg-white hover:shadow-md transition-all flex items-center justify-between gap-4 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-5 min-w-0">
        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
          <FileText className="w-7 h-7 text-slate-400 group-hover:text-white" />
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-bold text-gray-900 truncate mb-1.5 group-hover:text-blue-600 transition-colors">
            {session.title}
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold">
              <Layers className="w-3.5 h-3.5" />
              {session.versionsCount} إصدارات
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              {session.reviewsCount} تقييمات
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6 shrink-0">
        <div
          className={`flex flex-col items-center justify-center min-w-[70px] py-2 px-3 rounded-xl border-2 font-black ${getScoreColor(session.averageScore)}`}
        >
          <span className="text-[10px] uppercase tracking-wider opacity-70 mb-0.5">
            المعدل
          </span>
          <div className="flex items-baseline gap-0.5">
            <span className="text-xl">{session.averageScore}</span>
            <span className="text-[10px]">%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
