import { useState } from "react";
import { z } from "zod";
import { forgotPassword, resetPassword } from "../api/axios";

type Step = "email" | "verification" | "reset" | "success";

export const useForgotPassword = () => {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = z
      .string()
      .email("صيغة البريد الإلكتروني غير صحيحة")
      .safeParse(email);

    if (!result.success) {
      setErrors({ email: result.error.issues[0].message });
      return;
    }

    setIsLoading(true);
    try {
      await forgotPassword(email);
      setStep("verification");
    } catch (err: any) {
      const serverMessage =
        err.response?.data?.title || "البريد الإلكتروني غير مسجل أو حدث خطأ";
      setErrors({ email: serverMessage });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode) {
      setErrors({ verification: "رمز التحقق مطلوب" });
    } else {
      setStep("reset");
      setErrors({});
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = z
      .object({
        newPassword: z
          .string()
          .min(6, "كلمة المرور يجب أن تكون 6 خانات على الأقل"),
        confirmPassword: z.string(),
      })
      .refine((data) => data.newPassword === data.confirmPassword, {
        message: "كلمات المرور غير متطابقة",
        path: ["confirmPassword"],
      })
      .safeParse({ newPassword, confirmPassword });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach(
        (issue) => (fieldErrors[issue.path[0]] = issue.message),
      );
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      await resetPassword({
        Email: email,
        Token: verificationCode,
        NewPassword: newPassword,
      });
      setStep("success");
    } catch (err: any) {
      const serverMessage =
        err.response?.data?.title || "فشل في إعادة تعيين كلمة المرور";
      setErrors({ newPassword: serverMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    step,
    email,
    setEmail,
    verificationCode,
    setVerificationCode,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    errors,
    isLoading,
    handleEmailSubmit,
    handleVerificationSubmit,
    handlePasswordReset,
  };
};
