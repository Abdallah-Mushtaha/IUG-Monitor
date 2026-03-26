import { z } from "zod";

const passwordSchema = z
  .string()
  .min(1, "كلمة المرور مطلوبة")
  .min(6, "يجب أن تكون كلمة المرور 6 خانات على الأقل");

const emailSchema = z
  .string()
  .min(1, "البريد الإلكتروني مطلوب")
  .email("صيغة البريد الإلكتروني غير صحيحة");

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const signupSchema = z.object({
  firstName: z.string().min(1, "الاسم الأول مطلوب"),
  lastName: z.string().min(1, "اسم العائلة مطلوب"),
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: z.string().min(1, "يرجى تأكيد كلمة المرور"),
  dateOfBirth: z.string().min(1, "تاريخ الميلاد مطلوب"),
  gender: z.preprocess(
    (val) => (val === "" ? undefined : Number(val)),
    z.number({ invalid_type_error: "يرجى اختيار الجنس" })
  ),
  university: z.string().min(1, "الجامعة مطلوبة"),
  major: z.string().min(1, "التخصص مطلوب"),
  acceptedTerms: z.literal(true, {
    errorMap: () => ({ message: "يجب الموافقة على الشروط للمتابعة" }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "كلمات المرور غير متطابقة",
  path: ["confirmPassword"],
});

const validateForm = (schema: z.ZodSchema, data: unknown) => {
  const result = schema.safeParse(data);
  if (!result.success) {
    const errors: Record<string, string> = {};
    result.error.issues.forEach((issue) => {
      errors[issue.path[0].toString()] = issue.message;
    });
    return { isValid: false, errors };
  }
  return { isValid: true, errors: {} };
};

export const validateSignupForm = (data: unknown) => validateForm(signupSchema, data);
export const validateLoginForm = (data: unknown) => validateForm(loginSchema, data);

export const getUserInitials = (firstName: string, lastName: string) => {
  if (!firstName || !lastName) return "";
  return (firstName[0] + lastName[0]).toUpperCase();
};