import { School, Sparkles } from "lucide-react";

export default function SignupSidebar() {
  return (
    <div className="hidden lg:flex lg:w-[40%] bg-[#0644cc] relative p-10 flex-col justify-between overflow-hidden shadow-[inset_-10px_0_30px_rgba(0,0,0,0.1)]">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-400 rounded-full blur-[120px] opacity-20"></div>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center">
            <School className="text-white w-6 h-6" />
          </div>
          <span className="text-lg font-bold text-blue-100 uppercase tracking-tight">
            IUG Research Monitor
          </span>
        </div>
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-white text-[11px] font-medium backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-blue-300" />
            <span>مستقبل البحث الأكاديمي الذكي</span>
          </div>
          <h1 className="text-4xl font-black text-white leading-tight">
            تميزك يبدأ <br />
            <span className="text-blue-300">هنا والآن</span>
          </h1>
          <p className="text-blue-50/70 text-base max-w-xs leading-relaxed font-medium">
            راقب أبحاثك وحلّل مستنداتك مع المساعد الذكي لطلبة الجامعة الإسلامية.
          </p>
        </div>
      </div>
      <div className="relative z-10 p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex -space-x-2 space-x-reverse">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 border-[#0644cc] bg-slate-300 overflow-hidden"
              >
                <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="u" />
              </div>
            ))}
          </div>
          <span className="text-[10px] text-blue-200 font-bold">
            +150 طالب مسجل
          </span>
        </div>
        <p className="text-white text-[11px] font-semibold opacity-80">
          مشروع تخرج الجامعة الإسلامية © 2026
        </p>
      </div>
    </div>
  );
}
