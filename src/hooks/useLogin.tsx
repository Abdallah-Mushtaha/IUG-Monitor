import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { loginUser, confirmEmail } from "../api/axios";

export const useLogin = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isEmailConfirmed, setIsEmailConfirmed] = useState(false);

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      if (rememberMe) localStorage.setItem("rememberedEmail", formData.email);
      else localStorage.removeItem("rememberedEmail");

      if (data.accessToken) {
        setTimeout(() => navigate("/dashboard"), 100);
      }
    },
    onError: (error: any) => {
      const status = error?.response?.status;
      const data = error?.response?.data;
      const serverMsg = (
        data?.detail ||
        data?.message ||
        data?.title ||
        ""
      ).toLowerCase();

      if ((status === 500 || status === 400) && serverMsg.includes("confirm")) {
        setIsEmailConfirmed(false);
        setShowConfirmModal(true);
      }
    },
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(formData);
  };

  return {
    formData,
    errors,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,
    mutation: loginMutation,
    handleSubmit,
    showConfirmModal,
    setShowConfirmModal,
    isEmailConfirmed,
    handleConfirmAndLogin: () => {
      setShowConfirmModal(false);
      if (isEmailConfirmed && formData.password) loginMutation.mutate(formData);
    },
    handleChange: (field: string, value: string) =>
      setFormData((prev) => ({ ...prev, [field]: value })),
  };
};
