import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white/70 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50 p-2">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between ">
        <Link
          to="/"
          className="flex items-center gap-4 group transition-all duration-300"
        >
          <div className="relative">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-[#0644cc] to-[#3b82f6] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 group-hover:rotate-6 transition-transform duration-300">
              <span className="text-white font-black text-sm md:text-base tracking-tighter">
                IUG
              </span>
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>

          <div className="flex flex-col border-r-2 border-slate-100 pr-4">
            <span className="text-sm md:text-lg font-black text-slate-900 tracking-tight leading-none">
              بوابة الأبحاث الذكية
            </span>
            <span className="text-[10px] md:text-[12px] font-bold text-blue-600/80 tracking-widest uppercase mt-1">
              Student Research Portal
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
}
