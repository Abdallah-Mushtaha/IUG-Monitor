import { BookOpen } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-gray-200 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-gray-900">
            IUG Research Monitor
          </span>
        </div>
        <p className="text-gray-600 text-sm text-center md:text-right">
          مساعد ذكي أكاديمي تم تطويره كمشروع التخرج لجامعة الإسلامية بغزة
        </p>
      </div>
    </div>
  </footer>
);
