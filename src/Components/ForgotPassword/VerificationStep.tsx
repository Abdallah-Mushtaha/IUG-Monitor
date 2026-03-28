interface Props {
  code: string;
  setCode: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  error?: string;
  generatedCode: string;
}

export const VerificationStep = ({
  code,
  setCode,
  onSubmit,
  error,
  generatedCode,
}: Props) => (
  <form onSubmit={onSubmit} className="space-y-6 text-center">
    <h1 className="text-2xl font-bold">رمز التحقق</h1>
    <p className="text-gray-500 text-sm">أدخل الرمز المرسل إلى بريدك</p>
    <input
      type="text"
      value={code}
      onChange={(e) => setCode(e.target.value)}
      className="w-full px-4 py-3 rounded-lg border-2 text-center text-2xl tracking-[1em] focus:border-blue-500 outline-none"
      maxLength={6}
    />
    {error && <p className="text-red-600 text-sm">{error}</p>}
    <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
      <span className="text-sm text-blue-700 font-bold">
        رمز الاختبار: {generatedCode}
      </span>
    </div>
    <button className="w-full bg-blue-600 text-white py-3 rounded-lg cursor-pointer">
      تأكيد الرمز
    </button>
  </form>
);
