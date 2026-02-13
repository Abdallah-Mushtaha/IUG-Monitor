import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

export const Navbar = () => (
  <nav className="border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-gray-900">
            IUG Research Monitor
          </span>
        </Link>
        <div className="flex gap-3">
          <Link to="/login">
            <button className="px-4 py-2 h-10 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 transition">
              تسجيل الدخول
            </button>
          </Link>
          <Link to="/signup">
            <button className="px-4 py-2 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium transition">
              إنشاء حساب
            </button>
          </Link>
        </div>
      </div>
    </div>
  </nav>
);
