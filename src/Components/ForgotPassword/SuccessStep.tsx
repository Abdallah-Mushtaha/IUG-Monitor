import { CheckCircle } from "lucide-react";

export const SuccessStep = ({ onLogin }: { onLogin: () => void }) => (
  <div className="text-center">
    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
    <h1 className="text-2xl font-bold mb-4">تم التغيير!</h1>
    <button
      onClick={onLogin}
      className="w-full bg-blue-600 text-white py-3 rounded-lg cursor-pointer"
    >
      دخول الآن
    </button>
  </div>
);
