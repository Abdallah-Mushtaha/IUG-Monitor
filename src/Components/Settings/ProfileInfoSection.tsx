import React, { useState } from "react";
import {
  User,
  Mail,
  Edit3,
  ChevronDown,
  ChevronUp,
  UserCircle,
  Calendar,
  Layers,
  School,
  VenetianMask,
} from "lucide-react";
import ProfileInfoSkeleton from "./ProfileInfoSkeleton";

export default function ProfileInfoSection({ user, onEdit }: any) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!user) {
    return <ProfileInfoSkeleton />;
  }

  const infoFields = [
    {
      label: "الاسم الأول",
      value: user.firstName,
      icon: <User className="w-5 h-5" />,
    },
    {
      label: "اسم العائلة",
      value: user.lastName,
      icon: <User className="w-5 h-5" />,
    },
    {
      label: "البريد الإلكتروني",
      value: user.email,
      icon: <Mail className="w-5 h-5" />,
    },
    {
      label: "تاريخ الميلاد",
      value: user.dateOfBirth
        ? new Date(user.dateOfBirth).toLocaleDateString("ar-EG")
        : "---",
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      label: "الجنس",
      value:
        user.gender === "Male"
          ? "ذكر"
          : user.gender === "Female"
            ? "أنثى"
            : user.gender,
      icon: <VenetianMask className="w-5 h-5" />,
    },
    {
      label: "الجامعة",
      value: user.university,
      icon: <School className="w-5 h-5" />,
    },
    {
      label: "التخصص",
      value: user.major,
      icon: <Layers className="w-5 h-5" />,
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all mb-6">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full bg-gray-50/50 px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-4 text-right">
          <div
            className={`p-2 rounded-lg transition-colors ${isExpanded ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"}`}
          >
            <UserCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-md font-bold text-gray-900">
              البيانات الشخصية
            </h3>
            <p className="text-xs text-gray-500">
              إدارة معلوماتك الأساسية والأكاديمية
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${isExpanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-6 border-t border-gray-100">
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8"
            dir="rtl"
          >
            {infoFields.map((field, index) => (
              <div key={index} className="flex items-start gap-4 group">
                <div className="p-3 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors duration-300">
                  {field.icon}
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    {field.label}
                  </p>
                  <p className="text-sm font-bold text-gray-800 break-all">
                    {field.value || "---"}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-50">
            <div className="flex items-center gap-2 text-[11px] text-gray-400 order-2 md:order-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
              آخر تحديث: {new Date().toLocaleDateString("ar-EG")}
            </div>

            <button
              onClick={onEdit}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 px-6 py-2.5 rounded-xl transition-all duration-300 font-bold active:scale-95 group cursor-pointer shadow-lg shadow-blue-100 order-1 md:order-2 text-sm"
            >
              <Edit3 className="w-4 h-4" />
              تعديل البيانات
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
