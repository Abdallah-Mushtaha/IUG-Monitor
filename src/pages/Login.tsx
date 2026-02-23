import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { SignJWT } from "jose";
import { validateLoginForm } from "../utils/validationUtils";
import Header from "../Components/sharedComponents/Header";
import LoginFooter from "../Components/Login/LoginFooter";
import { loginUser } from "../api/axios";
import LoginForm from "../Components/Login/LoginForm";
import LoginError from "../Components/Login/LoginError";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setFormData((prev) => ({ ...prev, email: savedEmail }));
      setRememberMe(true);
    }
  }, []);

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: async (data) => {
      const secret = new TextEncoder().encode(
        "your-256-bit-secret-key-here-minimum-32-chars",
      );
      const token = await new SignJWT({
        id: data.id,
        email: data.email,
        name: data.name,
      })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("24h")
        .sign(secret);

      if (rememberMe) {
        localStorage.setItem("rememberedEmail", formData.email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      localStorage.setItem("token", token);
      navigate("/dashboard");
    },
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateLoginForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }
    mutation.mutate(formData);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col text-right"
      dir="rtl"
    >
      <Header />
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
              تسجيل الدخول
            </h1>
            <p className="text-center text-gray-600 mb-8">
              أهلاً بعودتك! يرجى تسجيل الدخول إلى حسابك
            </p>

            {mutation.isError && (
              <LoginError
                message={
                  mutation.error instanceof Error
                    ? mutation.error.message
                    : "خطأ في تسجيل الدخول"
                }
              />
            )}

            <LoginForm
              formData={formData}
              errors={errors}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              rememberMe={rememberMe}
              setRememberMe={setRememberMe}
              isPending={mutation.isPending}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
            />

            <LoginFooter />
          </div>
        </div>
      </div>
    </div>
  );
}
