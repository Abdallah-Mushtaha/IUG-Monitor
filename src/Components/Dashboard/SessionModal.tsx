import { X, MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";

interface SessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string) => void;
  isLoading: boolean;
}

export function SessionModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}: SessionModalProps) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (isOpen) {
      setTitle("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden transform transition-all border border-slate-100">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-blue-600" />
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full transition cursor-pointer"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-black text-slate-800 mb-2">
              عنوان المحادثة الجديدة
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              أدخل عنواناً يصف موضوع بحثك أو ملفاتك لمساعدتنا في تنظيم جلساتك
              الأكاديمية بشكل أفضل.
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input
                autoFocus
                type="text"
                placeholder="مثلاً: مراجعة مشروع التخرج - الفصل الأول"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <button
              disabled={!title.trim() || isLoading}
              onClick={() => onSubmit(title)}
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? "جاري الإنشاء..." : "ابدأ الجلسة الآن"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
