import React from "react";
import { BellRing, Mail, FileUp } from "lucide-react";

const NotificationPreferences = React.memo(() => {
  const options = [
    {
      id: "email_notif",
      title: "الإشعارات عبر البريد الإلكتروني",
      desc: "استقبال تنبيهات عن جلسات الشات الجديدة والتقييمات",
      icon: Mail,
    },
    {
      id: "file_notif",
      title: "تنبيهات المتابعة",
      desc: "إشعارات بخصوص التحديثات على ملفاتك المرفوعة",
      icon: FileUp,
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex items-center gap-3">
        <div className="p-2 bg-blue-50 rounded-lg">
          <BellRing className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">تفضيلات الإشعارات</h2>
          <p className="text-sm text-gray-500">
            تحكم في كيفية وصول التنبيهات إليك
          </p>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {options.map((option) => (
          <label
            key={option.id}
            className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition cursor-pointer group"
          >
            <div className="pt-1">
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 rounded border-2 border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer transition-colors"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <option.icon className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                <p className="font-bold text-gray-900">{option.title}</p>
              </div>
              <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">
                {option.desc}
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
});

export default NotificationPreferences;
