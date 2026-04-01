import { Mail, ExternalLink, CheckCircle } from "lucide-react";

interface Props {
  email: string;
  isConfirmed: boolean;
  onClose: () => void;
}

export default function ConfirmEmailModal({
  email,
  isConfirmed,
  onClose,
}: Props) {
  const getInboxUrl = (userEmail: string) => {
    const domain = userEmail.split("@")[1]?.toLowerCase();

    if (domain === "gmail.com" || domain?.includes("iugaza")) {
      return `https://mail.google.com/mail/u/${userEmail}/#inbox`;
    }

    if (
      domain === "outlook.com" ||
      domain === "hotmail.com" ||
      domain === "live.com"
    ) {
      return "https://outlook.live.com/mail/0/inbox";
    }

    return `https://${domain}`;
  };

  const inboxUrl = getInboxUrl(email);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center border border-slate-100 animate-in fade-in zoom-in duration-300">
        <div
          className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6 ${
            isConfirmed
              ? "bg-green-100 text-green-600"
              : "bg-blue-100 text-blue-600"
          }`}
        >
          {isConfirmed ? (
            <CheckCircle className="w-10 h-10" />
          ) : (
            <Mail className="w-10 h-10" />
          )}
        </div>

        <h3 className="text-2xl font-bold text-slate-800 mb-3">
          {isConfirmed ? "تم تفعيل الحساب" : "خطوة أخيرة للبدء"}
        </h3>

        <p className="text-slate-500 mb-8 leading-relaxed text-sm sm:text-base">
          {isConfirmed
            ? "تهانينا! تم تفعيل بريدك الإلكتروني بنجاح. يمكنك الآن العودة وإكمال تسجيل الدخول."
            : `يرجى توثيق حسابك عبر الرابط المرسل إلى بريدك: ${email}`}
        </p>

        {!isConfirmed ? (
          <div className="flex flex-col gap-4">
            <a
              href={inboxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all duration-200 active:scale-95"
            >
              الذهاب إلى البريد <ExternalLink className="w-5 h-5" />
            </a>

            <button
              onClick={onClose}
              className="text-slate-400 text-sm font-medium hover:text-slate-600 transition-colors"
            >
              إغلاق النافذة
            </button>
          </div>
        ) : (
          <button
            onClick={onClose}
            className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold hover:bg-green-700 hover:shadow-lg hover:shadow-green-200 transition-all duration-200 active:scale-95"
          >
            متابعة تسجيل الدخول
          </button>
        )}
      </div>
    </div>
  );
}
