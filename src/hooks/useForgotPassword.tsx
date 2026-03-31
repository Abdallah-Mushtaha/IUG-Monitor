import { useState } from "react";
import { z } from "zod";
import { forgotPassword, resetPassword } from "../api/axios";

type Step = "email" | "reset" | "success";

export const useForgotPassword = () => {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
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
      const responseData = await forgotPassword(email);

      console.log("Forgot Password Response:", responseData);

      setStep("reset");
    } catch (err: any) {
      console.error(
        "Forgot Password Error:",
        err.response?.data || err.message,
      );

      const serverData = err.response?.data;
      const message =
        serverData?.errors?.email?.[0] ||
        serverData?.title ||
        "حدث خطأ أثناء إرسال الطلب";
      setErrors({ email: message });
    } finally {
      setIsLoading(false);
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
        (issue) => (fieldErrors[issue.path[0] as string] = issue.message),
      );
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      await resetPassword({
        email: email,
        token: "default-token",
        newPassword: newPassword,
      });
      setStep("success");
    } catch (err: any) {
      const serverData = err.response?.data;
      setErrors({ newPassword: serverData?.title || "فشل تحديث كلمة المرور" });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    step,
    email,
    setEmail,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    errors,
    isLoading,
    handleEmailSubmit,
    handlePasswordReset,
  };
};
