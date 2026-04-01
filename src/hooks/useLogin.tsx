import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { loginUser, confirmEmail } from "../api/axios";
import { validateLoginForm } from "../utils/validationUtils";

export const useLogin = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isEmailConfirmed, setIsEmailConfirmed] = useState(false);

  const confirmMutation = useMutation({
    mutationFn: confirmEmail,
    onSuccess: () => {
      setIsEmailConfirmed(true);
      setShowConfirmModal(true);
    },
  });

  useEffect(() => {
    const emailParam = searchParams.get("email");
    const tokenParam = searchParams.get("token");

    if (emailParam && tokenParam) {
      setFormData((prev) => ({ ...prev, email: emailParam }));
      confirmMutation.mutate({ email: emailParam, token: tokenParam });
    } else {
      const savedEmail = localStorage.getItem("rememberedEmail");
      if (savedEmail) {
        setFormData((prev) => ({ ...prev, email: savedEmail }));
        setRememberMe(true);
      }
    }
  }, [searchParams]);

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      if (rememberMe) localStorage.setItem("rememberedEmail", formData.email);
      else localStorage.removeItem("rememberedEmail");

      const token = data.accessToken || data.AccessToken;
      const refresh = data.refreshToken || data.RefreshToken;

      if (token) {
        localStorage.setItem("accessToken", token);
        if (refresh) localStorage.setItem("refreshToken", refresh);
        setTimeout(() => navigate("/dashboard"), 100);
      }
    },
    onError: (error: any) => {
      const serverMsg =
        error?.response?.data?.detail || error?.response?.data?.message || "";

      // التحقق من رسالة التوثيق لفتح البوب اب تلقائياً
      if (
        error.code === "ERR_FAILED" ||
        serverMsg.includes("confirm your email") ||
        serverMsg.includes("not confirmed")
      ) {
        setShowConfirmModal(true);
      }
    },
  });

  const getErrorMessage = (error: any) => {
    const status = error?.response?.status;
    const data = error?.response?.data;
    const serverMsg = (
      data?.detail ||
      data?.title ||
      data?.message ||
      ""
    ).toLowerCase();

    if (
      serverMsg.includes("confirm your email") ||
      serverMsg.includes("not confirmed")
    ) {
      return "يجب عليك تأكيد بريدك الإلكتروني قبل تسجيل الدخول.";
    }

    if (status === 401) return "الإيميل أو كلمة المرور غير صحيحة.";
    if (status === 400) return "بيانات الدخول غير مكتملة أو خاطئة.";
    if (status === 500) {
      return "حدث خطأ في الخادم، غالباً الحساب يحتاج لتوثيق.";
    }

    return "حدث خطأ غير متوقع، حاول مرة أخرى.";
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
    showConfirmModal,
    setShowConfirmModal,
    isEmailConfirmed,
  };
};
