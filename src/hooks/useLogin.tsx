import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../api/axios";
import { validateLoginForm } from "../utils/validationUtils";

export const useLogin = () => {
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
    onSuccess: (data) => {
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", formData.email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      const token = data.accessToken || data.AccessToken;
      const refresh = data.refreshToken || data.RefreshToken;

      if (token) {
        localStorage.setItem("accessToken", token);
        if (refresh) localStorage.setItem("refreshToken", refresh);
        setTimeout(() => navigate("/dashboard"), 100);
      }
    },
  });

  const getErrorMessage = (error: any) => {
    const status = error?.response?.status;
    const data = error?.response?.data;
    const serverMsg = data?.detail || data?.title || data?.message;

    if (
      status === 401 ||
      serverMsg?.includes("Invalid") ||
      serverMsg?.includes("not found")
    ) {
      return "الإيميل أو كلمة المرور غير صحيحة.";
    }

    switch (status) {
      case 400:
        return "بيانات الدخول غير مكتملة أو خاطئة.";
      case 404:
        return "الحساب غير موجود، يرجى التأكد من البيانات.";
      case 500:
        return "مشكلة فنية في السيرفر، جاري العمل على حلها، يرجى التحقق من صحة بياناتك المدخله ايضا.";
      default:
        return serverMsg || "حدث خطأ غير متوقع، حاول مرة أخرى.";
    }
  };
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

  return {
    formData,
    errors,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,
    mutation,
    handleChange,
    handleSubmit,
    getErrorMessage,
  };
};
