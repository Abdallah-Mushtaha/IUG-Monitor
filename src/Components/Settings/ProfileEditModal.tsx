import React from "react";
import { X, User, Mail } from "lucide-react";

export default function ProfileEditModal({
  isOpen,
  onClose,
  formData,
  setFormData,
  onSubmit,
  isSaving,
}: any) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="relative p-6 md:p-8 border-b border-gray-50 bg-gradient-to-br from-white to-gray-50/50">
          <button
            onClick={onClose}
            className="absolute left-4 top-4 md:left-6 md:top-6 p-2 rounded-full hover:bg-gray-100 text-gray-400 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-1">
            تعديل الملف الشخصي
          </h3>
          <p className="text-sm md:text-base text-gray-500 font-medium">
            حدث بياناتك الأساسية للتواصل
          </p>
        </div>

        <div className="overflow-y-auto">
          <form onSubmit={onSubmit} className="p-6 md:p-8">
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="w-full">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                    <span className="text-blue-500">
                      <User className="w-4 h-4" />
                    </span>
                    الاسم الأول
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData((prev: any) => ({
                        ...prev,
                        firstName: e.target.value,
                      }))
                    }
                    className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-4 py-3 text-gray-900 font-semibold focus:bg-white focus:border-blue-500 outline-none transition-all text-sm md:text-base"
                    required
                  />
                </div>
                <div className="w-full">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                    <span className="text-blue-500">
                      <User className="w-4 h-4" />
                    </span>
                    اسم العائلة
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData((prev: any) => ({
                        ...prev,
                        lastName: e.target.value,
                      }))
                    }
                    className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-4 py-3 text-gray-900 font-semibold focus:bg-white focus:border-blue-500 outline-none transition-all text-sm md:text-base"
                    required
                  />
                </div>
              </div>

              <div className="w-full">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                  <span className="text-blue-500">
                    <Mail className="w-4 h-4" />
                  </span>
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev: any) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-4 py-3 text-gray-900 font-semibold focus:bg-white focus:border-blue-500 outline-none transition-all text-sm md:text-base"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col-reverse md:flex-row items-center gap-3 md:gap-4 mt-8 md:mt-10">
              <button
                type="button"
                onClick={onClose}
                className="w-full md:flex-1 bg-gray-100 text-gray-600 py-3.5 rounded-2xl font-bold hover:bg-gray-200 cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="w-full md:flex-[2] bg-blue-600 text-white py-3.5 rounded-2xl font-bold shadow-lg disabled:opacity-50 cursor-pointer"
              >
                {isSaving ? "جاري الحفظ..." : "حفظ التغييرات"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
