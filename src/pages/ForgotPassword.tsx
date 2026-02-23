import { useNavigate } from "react-router-dom";
import { useForgotPassword } from "../hooks/useForgotPassword";
import { StepsProgress } from "../Components/ForgotPassword/StepsProgress";
import { EmailStep } from "../Components/ForgotPassword/EmailStep";
import { VerificationStep } from "../Components/ForgotPassword/VerificationStep";
import { ResetStep } from "../Components/ForgotPassword/ResetStep";
import { SuccessStep } from "../Components/ForgotPassword/SuccessStep";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const logic = useForgotPassword();

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col"
      dir="rtl"
    >
      <header className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">IUG</span>
          </div>
          <span className="text-xl font-bold text-gray-900">
            IUG Research Monitor
          </span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          <StepsProgress step={logic.step} />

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
            <ResetStep
              newPass={logic.newPassword}
              setNewPass={logic.setNewPassword}
              confirmPass={logic.confirmPassword}
              setConfirmPass={logic.setConfirmPassword}
              onSubmit={logic.handlePasswordReset}
              errors={logic.errors}
              isLoading={logic.isLoading}
            />
          )}

          {logic.step === "success" && (
            <SuccessStep onLogin={() => navigate("/login")} />
          )}
        </div>
      </div>
    </div>
  );
}
