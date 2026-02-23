import { useState } from "react";
import { z } from "zod";
import { getUserByEmail, updatePassword } from "../api/axios";

type Step = "email" | "verification" | "reset" | "success";

export const useForgotPassword = () => {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");
  const [targetUserId, setTargetUserId] = useState<string | null>(null);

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
      const users = await getUserByEmail(email);
      if (users.length === 0) {
        setErrors({ email: "البريد الإلكتروني غير مسجل لدينا" });
      } else {
        setTargetUserId(users[0].id);
        setGeneratedCode(Math.random().toString().substring(2, 8));
        setStep("verification");
      }
    } catch {
      setErrors({ email: "حدث خطأ في الاتصال بالسيرفر" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode) setErrors({ verification: "رمز التحقق مطلوب" });
    else if (verificationCode !== generatedCode)
      setErrors({ verification: "رمز التحقق غير صحيح" });
    else {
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
      if (targetUserId) {
        await updatePassword(targetUserId, newPassword);
        setStep("success");
      }
    } catch {
      setErrors({ newPassword: "فشل في تحديث البيانات" });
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
    generatedCode,
    handleEmailSubmit,
    handleVerificationSubmit,
    handlePasswordReset,
  };
};
