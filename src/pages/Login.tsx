import { AlertCircle } from "lucide-react";
import Header from "../Components/sharedComponents/Header";
import LoginFooter from "../Components/Login/LoginFooter";
import LoginForm from "../Components/Login/LoginForm";
import LoginSidebar from "../Components/Login/LoginSidebar";
import { useLogin } from "../hooks/useLogin";

export default function Login() {
  const {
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
  } = useLogin();

  return (
    <div
      className="h-screen w-full bg-white flex flex-col lg:flex-row-reverse overflow-hidden font-sans"
      dir="rtl"
    >
      <LoginSidebar />
      <div className="w-full lg:w-[60%] flex flex-col bg-[#fdfdfd] h-full overflow-y-auto scrollbar-hide">
        <Header />
        <div className="flex-1 flex items-start lg:items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="w-full max-w-[450px]">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
                تسجيل الدخول
              </h2>
              <div className="h-1 w-10 bg-blue-600 rounded-full mt-1"></div>
            </div>

            {mutation.isError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2 text-xs animate-in fade-in duration-300">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p>{getErrorMessage(mutation.error)}</p>
              </div>
            )}

            <LoginForm
              formData={formData}
              errors={errors}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              rememberMe={rememberMe}
              setRememberMe={setRememberMe}
              isPending={mutation.isPending}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
            />

            <div className="mt-6 border-t border-slate-100 pt-6 pb-12 lg:pb-0">
              <LoginFooter />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
