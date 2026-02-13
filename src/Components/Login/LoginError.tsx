import { AlertCircle } from "lucide-react";

export default function LoginError({ message }: { message: string }) {
  return (
    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg flex items-center gap-2 text-sm">
      <AlertCircle className="w-4 h-4" />
      {message}
    </div>
  );
}
