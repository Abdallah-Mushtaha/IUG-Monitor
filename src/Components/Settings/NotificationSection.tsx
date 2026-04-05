import { useEffect, useRef } from "react";
import { BellRing } from "lucide-react";
import { getStudentDashboard } from "../../services/studentService";
import { toast } from "react-toastify";

export default function NotificationSection({
  notifications,
  setNotifications,
  currentSessionTitle,
}: any) {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const checkStatus = async () => {
    try {
      const data = await getStudentDashboard();
      const session = data.sessions.find(
        (s) => s.title === currentSessionTitle,
      );

      if (session && session.averageScore > 0) {
        toast.success(
          "  تم تحليل الملف! عد إلى الداش بورد لقرائة الانتقادات و لرؤية التحسينات الخاصة بالملف.",
          {
            position: "top-center",
            autoClose: 10000,
          },
        );
        setNotifications((prev: any) => ({ ...prev, followUpAlerts: false }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (notifications.followUpAlerts && currentSessionTitle) {
      checkStatus();
      intervalRef.current = setInterval(checkStatus, 10000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [notifications.followUpAlerts, currentSessionTitle]);

  const settings = [
    {
      title: "تنبيهات المتابعة",
      desc: "إشعارات بخصوص التحديثات على ملفاتك المرفوعة",
      key: "followUpAlerts",
      icon: <BellRing className="w-5 h-5 text-purple-500" />,
    },
  ];

  return (
    <section className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md mt-8">
      <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100 text-right">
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
            dir="rtl"
          >
            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-gray-100 rounded-xl group-hover:bg-white group-hover:shadow-sm transition-all">
                {item.icon}
              </div>
              <div className="text-right">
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

      <div className="px-6 py-4 bg-blue-50/30 border-t border-blue-50 text-right">
        <p className="text-xs text-blue-600 flex items-center gap-2 justify-end font-medium">
          {notifications.followUpAlerts
            ? "جاري مراقبة التحديثات حالياً"
            : "سيتم حفظ التغييرات تلقائياً عند التبديل"}
          <span
            className={`w-1.5 h-1.5 bg-blue-600 rounded-full ${notifications.followUpAlerts ? "animate-ping" : ""}`}
          ></span>
        </p>
      </div>
    </section>
  );
}
