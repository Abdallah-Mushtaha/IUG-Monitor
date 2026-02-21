import { Mail, BellRing } from "lucide-react";

export default function NotificationSection({
  notifications,
  setNotifications,
}: any) {
  const settings = [
    {
      title: "الإشعارات عبر البريد الإلكتروني",
      desc: "استقبال تنبيهات عن جلسات الشات الجديدة والتقييمات",
      key: "emailAlerts",
      icon: <Mail className="w-5 h-5 text-blue-500" />,
    },
    {
      title: "تنبيهات المتابعة",
      desc: "إشعارات بخصوص التحديثات على ملفاتك المرفوعة",
      key: "followUpAlerts",
      icon: <BellRing className="w-5 h-5 text-purple-500" />,
    },
  ];

  return (
    <section className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
      <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">تفضيلات الإشعارات</h2>
        <p className="text-sm text-gray-500 mt-1">
          خصص الطريقة التي تود البقاء بها على اطلاع
        </p>
      </div>

      <div className="divide-y divide-gray-50">
        {settings.map((item) => (
          <div
            key={item.key}
            className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors group"
          >
            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-gray-100 rounded-xl group-hover:bg-white group-hover:shadow-sm transition-all">
                {item.icon}
              </div>
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </p>
                <p className="text-sm text-gray-500 max-w-md leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={notifications[item.key]}
                onChange={(e) =>
                  setNotifications((prev: any) => ({
                    ...prev,
                    [item.key]: e.target.checked,
                  }))
                }
              />
              <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-[-150%] rtl:peer-checked:after:translate-x-[-150%] peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        ))}
      </div>

      <div className="px-6 py-4 bg-blue-50/30 border-t border-blue-50">
        <p className="text-xs text-blue-600 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></span>
          سيتم حفظ التغييرات تلقائياً عند التبديل
        </p>
      </div>
    </section>
  );
}
