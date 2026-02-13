import React, { useState } from "react";
import { User, Mail, Loader2, Save, Edit2 } from "lucide-react";

interface ProfileSettingsProps {
  user: any;
  formData: { name: string; email: string };
  errors: Record<string, string>;
  isSaving: boolean;
  onInputChange: (field: string, value: string) => void;
  onSave: (e: React.FormEvent) => Promise<void>;
}

const ProfileSettings = React.memo(
  ({
    formData,
    errors,
    isSaving,
    onInputChange,
    onSave,
  }: ProfileSettingsProps) => {
    const [isEditing, setIsEditing] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
      if (!isEditing) {
        e.preventDefault();
        setIsEditing(true);
        return;
      }

      await onSave(e);
      setIsEditing(false);
    };

    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">الملف الشخصي</h2>
          <p className="text-sm text-gray-500">تحديث معلوماتك الشخصية</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <User className="w-4 h-4" /> الاسم الكامل
            </label>
            <input
              type="text"
              disabled={!isEditing}
              value={formData.name}
              onChange={(e) => onInputChange("name", e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border transition outline-none ${
                !isEditing
                  ? "bg-gray-50 text-gray-500 cursor-not-allowed"
                  : "bg-white"
              } ${errors.name ? "border-red-500" : "border-gray-200 focus:border-blue-400"}`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Mail className="w-4 h-4" /> البريد الإلكتروني
            </label>
            <input
              type="email"
              disabled={!isEditing}
              value={formData.email}
              onChange={(e) => onInputChange("email", e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border transition outline-none ${
                !isEditing
                  ? "bg-gray-50 text-gray-500 cursor-not-allowed"
                  : "bg-white"
              } ${errors.email ? "border-red-500" : "border-gray-200 focus:border-blue-400"}`}
            />
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition font-medium shadow-md ${
                isEditing
                  ? "bg-green-600 hover:bg-green-700 text-white shadow-green-100"
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100"
              }`}
            >
              {isSaving ? (
                <>
                  {" "}
                  <Loader2 className="w-4 h-4 animate-spin" /> جاري
                  الحفظ...{" "}
                </>
              ) : isEditing ? (
                <>
                  {" "}
                  <Save className="w-4 h-4" /> حفظ التغييرات{" "}
                </>
              ) : (
                <>
                  {" "}
                  <Edit2 className="w-4 h-4" /> تعديل البيانات{" "}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    );
  },
);

export default ProfileSettings;
