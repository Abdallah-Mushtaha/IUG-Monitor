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
  const emailDomain = email.split("@")[1];
  const inboxUrl = `https://${emailDomain}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl text-center border border-slate-100">
        <div
          className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-6 ${isConfirmed ? "bg-green-100" : "bg-blue-100"}`}
        >
          {isConfirmed ? (
            <CheckCircle className="w-8 h-8 text-green-600" />
          ) : (
            <Mail className="w-8 h-8 text-blue-600" />
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-800 mb-2">
          {isConfirmed ? "تم توثيق الحساب بنجاح" : "يجب توثيق حسابك أولاً"}
        </h3>

        <p className="text-slate-500 mb-8 leading-relaxed">
          {isConfirmed
            ? "تم تفعيل بريدك الإلكتروني بنجاح. يمكنك الآن إدخال كلمة المرور وتسجيل الدخول."
            : `لقد أرسلنا رابط التفعيل إلى ${email}. يرجى التحقق من صندوق الوارد.`}
        </p>

        {!isConfirmed ? (
          <div className="flex flex-col gap-3">
            <a
              href={inboxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              الذهاب إلى البريد <ExternalLink className="w-4 h-4" />
            </a>
            <button
              onClick={onClose}
              className="text-slate-400 text-sm hover:underline"
            >
              إغلاق
            </button>
          </div>
        ) : (
          <button
            onClick={onClose}
            className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            متابعة تسجيل الدخول
          </button>
        )}
      </div>
    </div>
  );
}
