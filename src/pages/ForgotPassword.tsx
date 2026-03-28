import { useNavigate } from "react-router-dom";
import { useForgotPassword } from "../hooks/useForgotPassword";
import { StepsProgress } from "../Components/ForgotPassword/StepsProgress";
import { EmailStep } from "../Components/ForgotPassword/EmailStep";
import { VerificationStep } from "../Components/ForgotPassword/VerificationStep";
import { ResetStep } from "../Components/ForgotPassword/ResetStep";
import { SuccessStep } from "../Components/ForgotPassword/SuccessStep";
import Header from "../Components/sharedComponents/Header";
import AuthSidebar from "../Components/sharedComponents/AuthSidebar";
import { motion } from "framer-motion";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const logic = useForgotPassword();

  return (
    <div
      className="h-screen w-full bg-white flex flex-col lg:flex-row-reverse overflow-hidden font-sans"
      dir="rtl"
    >
      <AuthSidebar
        title="استعادة الوصول لحسابك الأكاديمي"
        description="لا تقلق، سنساعدك في استعادة حسابك خلال دقائق بسيطة وآمنة."
        highlightIndex={1}
      />

      <div className="w-full lg:w-[60%] flex flex-col bg-[#fdfdfd] h-full overflow-y-auto scrollbar-hide">
        <Header />

        <div className="flex-1 flex items-start lg:items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="w-full max-w-[480px]">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
                {logic.step === "email" && "استعادة الحساب"}
                {logic.step === "verification" && "تأكيد الرمز"}
                {logic.step === "reset" && "كلمة مرور جديدة"}
                {logic.step === "success" && "تم التغيير بنجاح"}
              </h2>
              <div className="h-1 w-10 bg-blue-600 rounded-full mt-1"></div>
            </div>

            <div className="mb-10">
              <StepsProgress step={logic.step} />
            </div>

            <div className="relative">
              {logic.step === "email" && (
                <EmailStep
                  email={logic.email}
                  setEmail={logic.setEmail}
                  onSubmit={logic.handleEmailSubmit}
                  error={logic.errors.email}
                  isLoading={logic.isLoading}
                />
              )}

              {logic.step === "verification" && (
                <VerificationStep
                  code={logic.verificationCode}
                  setCode={logic.setVerificationCode}
                  onSubmit={logic.handleVerificationSubmit}
                  error={logic.errors.verification}
                  generatedCode={logic.generatedCode}
                />
              )}

              {logic.step === "reset" && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.2, 0.65, 0.3, 0.9],
                    delay: 0.1,
                  }}
                  className="w-full max-w-[420px]"
                >
                  <ResetStep
                    newPass={logic.newPassword}
                    setNewPass={logic.setNewPassword}
                    confirmPass={logic.confirmPassword}
                    setConfirmPass={logic.setConfirmPassword}
                    onSubmit={logic.handlePasswordReset}
                    errors={logic.errors}
                    isLoading={logic.isLoading}
                  />
                </motion.div>
              )}

              {logic.step === "success" && (
                <SuccessStep onLogin={() => navigate("/login")} />
              )}
            </div>

            {logic.step !== "success" && (
              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <button
                  onClick={() => navigate("/login")}
                  className="text-sm font-bold text-slate-400 hover:text-blue-600 transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer"
                >
                  <span>العودة لتسجيل الدخول</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
