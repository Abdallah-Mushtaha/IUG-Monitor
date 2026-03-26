import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export const Hero = () => (
  <div className="text-center mb-16 px-4 p-3">
    <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-blue-100 rounded-full text-blue-600 text-sm font-medium">
      <Sparkles className="w-4 h-4" />
      <span>تميز أكاديمي بقوة الذكاء الاصطناعي</span>
    </div>

    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
      مساعدك الذكي لتميز البحث العلمي
    </h1>

    <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
      راقب وحلّل وارتقِ ببحثك مع ملاحظات ذكية من الذكاء الاصطناعي. احصل على رؤى
      فورية وتحليل شامل للمستندات وإرشادات أكاديمية شخصية.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <Link to="/signup" className="w-full sm:w-auto">
        <button className="px-8 h-11 rounded-md w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-base font-medium transition flex items-center justify-center gap-2">
          ابدأ مجاناً
          <ArrowIcon />
        </button>
      </Link>

      <Link to="/login" className="w-full sm:w-auto">
        <button className="px-8 h-11 rounded-md w-full sm:w-auto border border-gray-300 text-gray-700 text-base font-medium hover:bg-gray-50 transition">
          تسجيل الدخول
        </button>
      </Link>
    </div>
  </div>
);

const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="rtl:rotate-180"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
