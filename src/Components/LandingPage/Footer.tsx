import { BookOpen } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-gray-200 py-8 md:py-12">
    <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-gray-900 whitespace-nowrap">
            IUG Research Monitor
          </span>
        </div>
        <p className="text-gray-600 text-sm text-center md:text-right max-w-sm md:max-w-none leading-relaxed">
          مساعد ذكي أكاديمي تم تطويره كمشروع التخرج لجامعة الإسلامية بغزة
        </p>
      </div>
    </div>
  </footer>
);
