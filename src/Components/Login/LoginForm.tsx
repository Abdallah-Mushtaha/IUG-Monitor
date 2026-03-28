import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import FormInput from "../Signup/FormInput";
import { useNavigate } from "react-router-dom";

interface LoginFormProps {
  formData: any;
  errors: Record<string, string>;
  showPassword: boolean;
  setShowPassword: (val: boolean) => void;
  rememberMe: boolean;
  setRememberMe: (val: boolean) => void;
  isPending: boolean;
  handleChange: (field: string, value: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
}

export default function LoginForm({
  formData,
  errors,
  showPassword,
  setShowPassword,
  rememberMe,
  setRememberMe,
  isPending,
  handleChange,
  handleSubmit,
}: LoginFormProps) {
  const navigate = useNavigate();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormInput
        id="email"
        name="email"
        type="email"
        value={formData.email}
        placeholder="البريد الإلكتروني"
        error={errors.email}
        icon={<Mail className="w-5 h-5" />}
        onChange={(value) => handleChange("email", value)}
      />

      <FormInput
        id="password"
        name="password"
        type={showPassword ? "text" : "password"}
        value={formData.password}
        placeholder="كلمة المرور"
        error={errors.password}
        icon={<Lock className="w-5 h-5" />}
        iconRight={
          showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )
        }
        onIconRightClick={() => setShowPassword(!showPassword)}
        onChange={(value) => handleChange("password", value)}
      />

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded border-2 border-gray-200 text-blue-600 cursor-pointer"
          />
          <span className="text-sm text-gray-600">تذكرني</span>
        </label>
        <button
          type="button"
          onClick={() => navigate("/forgot-password")}
          className="text-sm text-blue-600 hover:text-blue-700 font-semibold bg-transparent border-none p-0 cursor-pointer"
        >
          هل نسيت كلمة المرور؟
        </button>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-400 disabled:cursor-not-allowed cursor-pointer"
      >
        {isPending ? "جاري التحقق..." : "تسجيل الدخول"}
      </button>
    </form>
  );
}
