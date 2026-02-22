import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

export const Navbar = () => (
  <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-gray-900 text-sm sm:text-lg">
            IUG <span className="hidden sm:inline">Research</span> Monitor
          </span>
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <Link to="/login">
            <button className="px-2.5 sm:px-4 py-2 h-9 sm:h-10 border border-gray-300 text-gray-700 rounded-md text-[11px] sm:text-sm font-medium hover:bg-gray-50 transition whitespace-nowrap">
              تسجيل الدخول
            </button>
          </Link>
          <Link to="/signup">
            <button className="px-2.5 sm:px-4 py-2 h-9 sm:h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-[11px] sm:text-sm font-medium transition whitespace-nowrap">
              إنشاء حساب
            </button>
          </Link>
        </div>
      </div>
    </div>
  </nav>
);
