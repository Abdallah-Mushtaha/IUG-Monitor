import { Mail, ArrowRight } from "lucide-react";

interface Props {
  email: string;
  setEmail: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  error?: string;
  isLoading: boolean;
}

export const EmailStep = ({
  email,
  setEmail,
  onSubmit,
  error,
  isLoading,
}: Props) => (
  <>
    <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">
      هل نسيت كلمة المرور؟
    </h1>
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold mb-2 text-right">
          البريد الإلكتروني
        </label>
        <div className="relative">
          <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full px-4 py-3 pr-10 rounded-lg border-2 outline-none ${error ? "border-red-500" : "border-gray-200 focus:border-blue-500"}`}
            placeholder="example@gmail.com"
          />
        </div>
        {error && (
          <p className="text-red-600 text-xs mt-1 text-right">{error}</p>
        )}
      </div>
      <button
        disabled={isLoading}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 cursor-pointer"
      >
        {isLoading ? "جاري التحقق..." : "إرسال الرمز"}
        <ArrowRight className="w-4 h-4 rotate-180" />
      </button>
    </form>
  </>
);
