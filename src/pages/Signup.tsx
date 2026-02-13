import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, AlertCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { SignJWT } from "jose";
import FormInput from "../Components/Signup/FormInput";
import { signupUser } from "../services/api";
import { getUserInitials, validateSignupForm } from "../utils/validationUtils";
import Header from "../Components/sharedComponents/Header";
import SignupFooter from "../Components/Signup/SignupFooter";

interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState<SignupFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const mutation = useMutation({
    mutationFn: signupUser,
    onSuccess: async (data) => {
      const secret = new TextEncoder().encode(
        "your-256-bit-secret-key-here-minimum-32-chars",
      );
      const token = await new SignJWT({ id: data.id, email: data.email })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("24h")
        .sign(secret);

      const userData = {
        id: Number(data.id),
        name: data.name,
        email: data.email,
        avatar: getUserInitials(data.name),
      };

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));
      navigate("/dashboard");
    },
  });

  const handleChange = (field: keyof SignupFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateSignupForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }
    mutation.mutate({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div
      className="min-h-screen bg-linear-to-br from-blue-50 to-white flex flex-col text-right"
      dir="rtl"
    >
      <Header />

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
              إنشاء حساب جديد
            </h1>
            <p className="text-center text-gray-600 mb-8">
              انضم إلى IUG Research Monitor وابدأ رحلتك الأكاديمية
            </p>

            {mutation.isError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg flex items-center gap-2 text-sm">
                <AlertCircle className="w-4 h-4" />
                حدث خطأ أثناء إنشاء الحساب. حاول مرة أخرى.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <FormInput
                id="name"
                name="name"
                type="text"
                value={formData.name}
                placeholder="الاسم الكامل"
                error={errors.name}
                icon={<User className="w-5 h-5" />}
                onChange={(value) => handleChange("name", value)}
              />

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

              <FormInput
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                placeholder="تأكيد كلمة المرور"
                error={errors.confirmPassword}
                icon={<Lock className="w-5 h-5" />}
                iconRight={
                  showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )
                }
                onIconRightClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                onChange={(value) => handleChange("confirmPassword", value)}
              />

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="w-4 h-4 rounded border-2 border-gray-200 text-blue-600 cursor-pointer mt-1"
                />
                <span className="text-sm text-gray-600">
                  أوافق على{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    شروط الخدمة
                  </a>{" "}
                  و{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    سياسة الخصوصية
                  </a>
                </span>
              </label>

              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-400 disabled:cursor-not-allowed"
              >
                {mutation.isPending ? "جاري الإنشاء..." : "إنشاء الحساب"}
              </button>
            </form>

            <SignupFooter />
          </div>
        </div>
      </div>
    </div>
  );
}
