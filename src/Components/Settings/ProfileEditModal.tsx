import React from "react";
import {
  X,
  User,
  Mail,
  Hash,
  BookOpen,
  GraduationCap,
  Calendar,
} from "lucide-react";

export default function ProfileEditModal({
  isOpen,
  onClose,
  formData,
  setFormData,
  onSubmit,
  isSaving,
}: any) {
  if (!isOpen) return null;

  const labels: Record<string, { text: string; icon: any }> = {
    name: { text: "الاسم الكامل", icon: <User className="w-4 h-4" /> },
    email: { text: "البريد الإلكتروني", icon: <Mail className="w-4 h-4" /> },
    studentId: { text: "رقم الطالب", icon: <Hash className="w-4 h-4" /> },
    major: { text: "التخصص", icon: <BookOpen className="w-4 h-4" /> },
    college: { text: "الكلية", icon: <GraduationCap className="w-4 h-4" /> },
    projectYear: { text: "سنة التخرج", icon: <Calendar className="w-4 h-4" /> },
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4 transition-all">
      <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="relative p-8 border-b border-gray-50 bg-gradient-to-br from-white to-gray-50/50">
          <button
            onClick={onClose}
            className="absolute left-6 top-6 p-2 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="text-2xl font-black text-gray-900 mb-1">
            تعديل الملف الشخصي
          </h3>
          <p className="text-gray-500 font-medium">
            حدث بياناتك الأكاديمية والشخصية
          </p>
        </div>

        <form onSubmit={onSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {Object.entries(formData).map(([key, value]) => (
              <div
                key={key}
                className={
                  key === "name" || key === "email" ? "md:col-span-2" : ""
                }
              >
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2 mr-1">
                  <span className="text-blue-500">{labels[key]?.icon}</span>
                  {labels[key]?.text || key}
                </label>
                <div className="relative group">
                  <input
                    type={key === "email" ? "email" : "text"}
                    value={value as string}
                    onChange={(e) =>
                      setFormData((prev: any) => ({
                        ...prev,
                        [key]: e.target.value,
                      }))
                    }
                    className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-4 py-3 text-gray-900 font-semibold focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                    required
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-10">
            <button
              type="submit"
              disabled={isSaving}
              className="flex-[2] relative overflow-hidden group bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:shadow-blue-300 disabled:opacity-50 transition-all active:scale-[0.98]"
            >
              <span className="relative z-10">
                {isSaving ? "جاري الحفظ..." : "حفظ التغييرات"}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all active:scale-[0.98]"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
