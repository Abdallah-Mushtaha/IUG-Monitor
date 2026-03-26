import React from "react";

interface TermsCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export default function TermsCheckbox({
  checked,
  onChange,
  error,
}: TermsCheckboxProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex items-start gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className={`w-4 h-4 rounded border-2 text-blue-600 cursor-pointer mt-1 ${
            error ? "border-red-500" : "border-gray-200"
          }`}
        />
        <span className="text-sm text-gray-600">
          أوافق على{" "}
          <a
            href="#"
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            شروط الخدمة
          </a>{" "}
          و{" "}
          <a
            href="#"
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            سياسة الخصوصية
          </a>
        </span>
      </label>
      {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
    </div>
  );
}
