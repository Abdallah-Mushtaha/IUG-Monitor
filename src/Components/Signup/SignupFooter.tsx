import { Link } from "react-router-dom";

export default function SignupFooter() {
  return (
    <>
      <div className="flex items-center gap-4 my-6">
        <div className="flex-1 border-t border-gray-200"></div>
        <span className="text-gray-500 text-sm">أو</span>
        <div className="flex-1 border-t border-gray-200"></div>
      </div>

      <p className="text-center text-gray-600">
        هل لديك حساب بالفعل؟{" "}
        <Link
          to="/login"
          className="text-blue-600 font-semibold hover:text-blue-700"
        >
          تسجيل الدخول
        </Link>
      </p>
    </>
  );
}
