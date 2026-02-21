import React from "react";

export default function TermsCheckbox() {
  return (
    <label className="flex items-start gap-2 cursor-pointer">
      <input
        type="checkbox"
        required
        className="w-4 h-4 rounded border-2 border-gray-200 text-blue-600 cursor-pointer mt-1"
      />
      <span className="text-sm text-gray-600">
        أوافق على{" "}
        <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
          شروط الخدمة
        </a>{" "}
        و{" "}
        <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
          سياسة الخصوصية
        </a>
      </span>
    </label>
  );
}
