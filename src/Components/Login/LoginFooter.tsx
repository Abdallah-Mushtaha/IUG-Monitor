import { Link } from "react-router-dom";

export default function LoginFooter() {
  return (
    <>
      <div className="flex items-center gap-4 my-6">
        <div className="flex-1 border-t border-gray-200"></div>
        <span className="text-gray-500 text-sm">أو</span>
        <div className="flex-1 border-t border-gray-200"></div>
      </div>

      <p className="text-center text-gray-600">
        ليس لديك حساب؟{" "}
        <Link
          to="/signup"
          className="text-blue-600 font-semibold hover:text-blue-700"
        >
          إنشاء حساب جديد
        </Link>
      </p>
    </>
  );
}
