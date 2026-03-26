import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { signupUser } from "../api/axios";
import { validateSignupForm } from "../utils/validationUtils";
import Header from "../Components/sharedComponents/Header";
import SignupFooter from "../Components/Signup/SignupFooter";
import SignupSidebar from "../Components/Signup/SignupSidebar";
import SignupForm from "../Components/Signup/SignupForm";

interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  dateOfBirth: string;
  gender: string;
  university: string;
  major: string;
  acceptedTerms: boolean;
}

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState<SignupFormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    dateOfBirth: "",
    gender: "",
    university: "",
    major: "",
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const mutation = useMutation({
    mutationFn: signupUser,
    onSuccess: () => navigate("/login"),
  });

  const handleChange = useCallback(
    (field: keyof SignupFormData, value: string | number | boolean) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[field];
          return newErrors;
        });
      }
    },
    [errors],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateSignupForm(formData);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    mutation.mutate({
      FirstName: formData.firstName,
      LastName: formData.lastName,
      Email: formData.email,

      password: formData.password,

      DateOfBirth: new Date(formData.dateOfBirth).toISOString(),

      Gender: parseInt(formData.gender),
      University: formData.university,
      Major: formData.major,
    });
  };

  return (
    <div
      className="h-screen w-full bg-white flex flex-col lg:flex-row-reverse overflow-hidden font-sans"
      dir="rtl"
    >
      <SignupSidebar />

      <div className="w-full lg:w-[60%] flex flex-col bg-[#fdfdfd] h-full overflow-y-auto scrollbar-hide">
        <Header />
        <div className="flex-1 flex items-start lg:items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="w-full max-w-[500px]">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
                إنشاء حساب
              </h2>
              <div className="h-1 w-10 bg-blue-600 rounded-full mt-1"></div>
            </div>

            {mutation.isError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2 text-xs">
                <AlertCircle className="w-4 h-4" />
                حدث خطأ، يرجى التحقق من البيانات.
              </div>
            )}

            <SignupForm
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              errors={errors}
              mutation={mutation}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              showConfirmPassword={showConfirmPassword}
              setShowConfirmPassword={setShowConfirmPassword}
            />

            <div className="mt-4 border-t border-slate-100 pt-4 pb-12 lg:pb-0">
              <SignupFooter />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
