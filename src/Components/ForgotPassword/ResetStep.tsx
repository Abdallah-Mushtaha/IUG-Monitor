interface Props {
  newPass: string;
  setNewPass: (val: string) => void;
  confirmPass: string;
  setConfirmPass: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  errors: Record<string, string>;
  isLoading: boolean;
}

export const ResetStep = ({
  newPass,
  setNewPass,
  confirmPass,
  setConfirmPass,
  onSubmit,
  errors,
  isLoading,
}: Props) => (
  <form onSubmit={onSubmit} className="space-y-6">
    <h1 className="text-2xl font-bold text-center">تعيين كلمة المرور</h1>
    <div>
      <input
        type="password"
        placeholder="كلمة المرور الجديدة"
        value={newPass}
        onChange={(e) => setNewPass(e.target.value)}
        className="w-full px-4 py-3 rounded-lg border-2 border-gray-500 focus:border-blue-500 outline-none"
      />
      {errors.newPassword && (
        <p className="text-red-600 text-xs mt-1 text-right">
          {errors.newPassword}
        </p>
      )}
    </div>
    <div>
      <input
        type="password"
        placeholder="تأكيد كلمة المرور"
        value={confirmPass}
        onChange={(e) => setConfirmPass(e.target.value)}
        className="w-full px-4 py-3 rounded-lg border-2 border-gray-500 focus:border-blue-500 outline-none "
      />
      {errors.confirmPassword && (
        <p className="text-red-600 text-xs mt-1 text-right">
          {errors.confirmPassword}
        </p>
      )}
    </div>
    <button
      disabled={isLoading}
      className="w-full bg-blue-600 text-white py-3 rounded-lg cursor-pointer"
    >
      تحديث
    </button>
  </form>
);
