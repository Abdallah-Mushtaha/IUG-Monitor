import { Link } from "react-router-dom";
import { BookOpen, Menu, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export const Navbar = () => {
  return (
    <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a
            href="#hero"
            className="flex items-center gap-2.5 shrink-0 group cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: -10, scale: 1.1 }}
              className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200"
            >
              <BookOpen className="w-6 h-6 text-white" />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-extrabold text-gray-900 text-lg leading-none tracking-tight">
                IUG <span className="text-blue-600">Research</span>
              </span>
              <span className="text-[10px] font-medium text-gray-500 tracking-[0.2em] uppercase">
                Monitor
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#hero"
              className="text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors"
            >
              الرئيسية
            </a>
            <a
              href="#features"
              className="text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors"
            >
              المميزات
            </a>
            <a
              href="#benefits"
              className="text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors"
            >
              عن المنصة
            </a>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link to="/login" className="hidden sm:block">
              <button className="px-5 py-2.5 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">
                تسجيل الدخول
              </button>
            </Link>

            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-2.5 bg-gray-900 text-white rounded-full text-sm font-bold shadow-xl shadow-gray-200 hover:bg-blue-600 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-blue-300" />
                <span>ابدأ الآن</span>
              </motion.button>
            </Link>

            <button className="md:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-lg">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
