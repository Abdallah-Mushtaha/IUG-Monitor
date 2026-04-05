import React from "react";

interface FormInputProps {
  id: string;
  name: string;
  type: string;
  value: string | number;
  placeholder: string;
  error?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  onIconRightClick?: () => void;
  onChange: (value: string) => void;
}

const FormInput: React.FC<FormInputProps> = ({
  id,
  name,
  type,
  value,
  placeholder,
  error,
  icon,
  iconRight,
  onIconRightClick,
  onChange,
}) => {
  return (
    <div className="w-full">
      <div className="relative group">
        {icon && (
          <div className="absolute inset-y-0 left-3 flex items-center text-gray-400 group-focus-within:text-blue-600 transition-colors pointer-events-none">
            {icon}
          </div>
        )}

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full py-3 ps-12 pe-12 bg-white border rounded-lg outline-none transition-all text-sm
    ${error ? "border-red-500 focus:ring-red-500" : "border-gray-200 focus:border-blue-600 focus:ring-blue-600"}
    placeholder:text-gray-400 text-gray-900
    [&::-ms-reveal]:hidden 
    [&::-ms-clear]:hidden
    [&::-webkit-password-toggle-button]:hidden
    [&::-webkit-credentials-auto-fill-button]:hidden`}
        />

        {iconRight && (
          <button
            type="button"
            onClick={onIconRightClick}
            className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            {iconRight}
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center gap-1">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormInput;
