import React from "react";
import {
  User,
  Mail,
  Hash,
  BookOpen,
  GraduationCap,
  Calendar,
  Edit3,
} from "lucide-react";

export default function ProfileInfoSection({ user, onEdit }: any) {
  if (!user) return null;

  const infoFields = [
    {
      label: "الاسم الكامل",
      value: user.name,
      icon: <User className="w-5 h-5" />,
    },
    {
      label: "البريد الإلكتروني",
      value: user.email,
      icon: <Mail className="w-5 h-5" />,
    },
    {
      label: "رقم الطالب",
      value: user.studentId,
      icon: <Hash className="w-5 h-5" />,
    },
    {
      label: "التخصص",
      value: user.major,
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      label: "الكلية",
      value: user.college,
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      label: "سنة التخرج",
      value: user.graduationYear,
      icon: <Calendar className="w-5 h-5" />,
    },
  ];

  return (
    <section className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden mb-8 transition-all hover:shadow-md">
      <div className="p-6 md:p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-l from-white to-gray-50/50">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-gray-800">
            البيانات الشخصية
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-1 font-medium">
            إدارة معلوماتك الشخصية والأكاديمية
          </p>
        </div>

        <button
          onClick={onEdit}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-5 py-2.5 rounded-2xl transition-all duration-300 font-bold active:scale-95 group"
        >
          <Edit3 className="w-4 h-4 transition-transform group-hover:rotate-12" />
          <span className="text-sm md:text-base">تعديل البيانات</span>
        </button>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
        {infoFields.map((field, index) => (
          <div key={index} className="flex items-start gap-4 group">
            <div className="p-3 bg-gray-50 rounded-2xl text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors duration-300">
              {field.icon}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                {field.label}
              </p>
              <p className="text-base font-bold text-gray-800 break-all">
                {field.value || "---"}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="px-8 py-4 bg-gray-50/50 text-gray-400 text-xs flex items-center gap-2 border-t border-gray-50">
        <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
        آخر تحديث لبياناتك كان في {new Date().toLocaleDateString("ar-EG")}
      </div>
    </section>
  );
}
