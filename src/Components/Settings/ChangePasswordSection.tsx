import React, { useState } from "react";
import { changePassword, logoutUser } from "../../services/authService";
import { toast } from "react-toastify";
import {
  KeyRound,
  Loader2,
  ShieldCheck,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function ChangePasswordSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!passwords.currentPassword || !passwords.newPassword) {
      toast.error("يرجى إدخال كلمة المرور الحالية والجديدة");
      return;
    }

    if (passwords.newPassword.length < 6) {
      toast.warn("كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    setIsChanging(true);
    try {
      await changePassword({
        CurrentPassword: passwords.currentPassword,
        NewPassword: passwords.newPassword,
      });

      toast.success("تم تغيير كلمة المرور بنجاح. سيتم تحويلك لتسجيل الدخول.");

      setTimeout(async () => {
        await logoutUser();
        window.location.href = "/login";
      }, 2000);
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || "فشل في تغيير كلمة المرور";
      toast.error(errorMsg);
      setIsChanging(false);
    }
  };
  return (
    <div className="bg-white rounded-2xl border border-gray-100 mt-8 shadow-sm overflow-hidden transition-all my-5">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full bg-gray-50/50 px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-4 text-right">
          <div
            className={`p-2 rounded-lg transition-colors ${isExpanded ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"}`}
          >
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-md font-bold text-gray-900">أمان الحساب</h3>
            <p className="text-xs text-gray-500">تغيير كلمة المرور الخاصة بك</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {!isExpanded && (
            <span className="text-sm text-blue-600 font-medium hidden sm:inline"></span>
          )}
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-6 border-t border-gray-100 space-y-6">
          <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100 mb-2 text-right">
            <ShieldCheck className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-800 leading-relaxed">
              بمجرد تغيير كلمة المرور، سيتم إنهاء جميع جلسات النشاط الحالية
              وسيتعين عليك تسجيل الدخول مرة أخرى باستخدام بيانات الاعتماد
              الجديدة.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 text-right"
            dir="rtl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">
                  كلمة المرور الحالية
                </label>
                <div className="relative">
                  <input
                    type={showCurrent ? "text" : "password"}
                    className="w-full pr-3 pl-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                    value={passwords.currentPassword}
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        currentPassword: e.target.value,
                      })
                    }
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent(!showCurrent)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">
                  كلمة المرور الجديدة
                </label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    className="w-full pr-3 pl-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                    value={passwords.newPassword}
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        newPassword: e.target.value,
                      })
                    }
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={isChanging}
                className="flex items-center justify-center gap-2 px-8 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 active:scale-95 disabled:bg-gray-300 transition-all shadow-lg shadow-blue-200 font-semibold cursor-pointer text-sm"
              >
                {isChanging ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    جاري المعالجة...
                  </>
                ) : (
                  "تحديث كلمة المرور"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
