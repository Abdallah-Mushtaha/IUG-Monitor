import { Link } from "react-router-dom";
import {
  BookOpen,
  GraduationCap,
  School,
  Mail,
  ExternalLink,
} from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-gray-900 text-lg whitespace-nowrap">
                IUG Research Monitor
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              منصة ذكية متكاملة لدعم البحث العلمي الأكاديمي، تهدف لتمكين
              الباحثين بأدوات الذكاء الاصطناعي المتطورة.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-gray-900 mb-6 text-sm uppercase tracking-wider">
              الوصول السريع
            </h4>
            <nav className="flex flex-col gap-4">
              <a
                href="#hero"
                className="text-gray-500 hover:text-blue-600 transition-colors text-sm inline-flex items-center gap-1 group"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-blue-600 transition-all" />
                الرئيسية
              </a>
              <a
                href="#features"
                className="text-gray-500 hover:text-blue-600 transition-colors text-sm inline-flex items-center gap-1 group"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-blue-600 transition-all" />
                المميزات
              </a>
              <a
                href="#benefits"
                className="text-gray-500 hover:text-blue-600 transition-colors text-sm inline-flex items-center gap-1 group"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-blue-600 transition-all" />
                عن المنصة
              </a>
            </nav>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-gray-900 mb-6 text-sm uppercase tracking-wider">
              الخدمات الجامعية
            </h4>
            <nav className="flex flex-col gap-4">
              <a
                href="https://www.iugaza.edu.ps"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-all text-sm font-medium group"
              >
                <span className="p-1.5 bg-white border border-gray-200 rounded-md group-hover:bg-blue-50 transition-colors">
                  <School className="w-4 h-4" />
                </span>
                موقع الجامعة
              </a>
              <a
                href="https://moodle.iugaza.edu.ps/login/index.php"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-all text-sm font-medium group"
              >
                <span className="p-1.5 bg-white border border-gray-200 rounded-md group-hover:bg-blue-50 transition-colors">
                  <GraduationCap className="w-4 h-4" />
                </span>
                بوابة الطالب
              </a>
              <a
                href="mailto:support@iugaza.edu"
                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-all text-sm font-medium group"
              >
                <span className="p-1.5 bg-white border border-gray-200 rounded-md group-hover:bg-blue-50 transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                الدعم الفني
              </a>
            </nav>
          </div>

          <div className="md:col-span-3">
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 shadow-sm relative overflow-hidden group">
              <h4 className="text-blue-700 font-bold mb-2 flex items-center gap-2">
                <ExternalLink className="w-4 h-4" />
                مشروع تخرج
              </h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                قسم الحوسبة المتنقلة <br />
                الجامعة الإسلامية بغزة - 2026
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs">
            © {currentYear} IUG Research Monitor. جميع الحقوق محفوظة
          </p>
          <div className="flex gap-6 text-xs text-gray-400 font-bold">
            <Link to="/privacy" className="hover:text-blue-600 uppercase">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-blue-600 uppercase">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
