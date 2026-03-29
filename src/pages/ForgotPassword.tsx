import { useNavigate } from "react-router-dom";
import { useForgotPassword } from "../hooks/useForgotPassword";
import { StepsProgress } from "../Components/ForgotPassword/StepsProgress";
import { EmailStep } from "../Components/ForgotPassword/EmailStep";
import { ResetStep } from "../Components/ForgotPassword/ResetStep";
import { SuccessStep } from "../Components/ForgotPassword/SuccessStep";
import Header from "../Components/sharedComponents/Header";
import AuthSidebar from "../Components/sharedComponents/AuthSidebar";
import { motion, AnimatePresence } from "framer-motion";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const logic = useForgotPassword();

  return (
    <div
      className="h-screen w-full bg-white flex flex-col lg:flex-row-reverse overflow-hidden font-sans"
      dir="rtl"
    >
      <AuthSidebar
        title="استعادة الوصول لحسابك"
        description="خطوات بسيطة وآمنة لتعيين كلمة مرور جديدة لحسابك الأكاديمي."
        highlightIndex={1}
      />

      <div className="w-full lg:w-[60%] flex flex-col bg-[#fdfdfd] h-full overflow-y-auto scrollbar-hide">
        <Header />

        <div className="flex-1 flex items-start lg:items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-[450px]">
            <div className="mb-8">
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">
                {logic.step === "email" && "نسيت كلمة المرور؟"}
                {logic.step === "reset" && "تعيين كلمة المرور"}
                {logic.step === "success" && "اكتملت العملية"}
              </h2>
              <div className="h-1.5 w-12 bg-blue-600 rounded-full mt-2"></div>
            </div>

            <StepsProgress step={logic.step} />

            <div className="relative mt-10">
              <AnimatePresence mode="wait">
                {logic.step === "email" && (
                  <motion.div
                    key="email"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <EmailStep
                      email={logic.email}
                      setEmail={logic.setEmail}
                      onSubmit={logic.handleEmailSubmit}
                      error={logic.errors.email}
                      isLoading={logic.isLoading}
                    />
                  </motion.div>
                )}

                {logic.step === "reset" && (
                  <motion.div
                    key="reset"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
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
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <SuccessStep onLogin={() => navigate("/login")} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {logic.step !== "success" && (
              <div className="mt-10 pt-6 border-t border-slate-100">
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
