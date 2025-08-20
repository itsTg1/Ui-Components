import { useState } from "react";
import { Eye, EyeOff, X, Loader2 } from "lucide-react";
import type { InputFieldProps } from "../../types";

const InputField: React.FC<InputFieldProps> = ({
  value = "",
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
  type = "text",
  showClear = false,
  showPasswordToggle = false,
  loading = false,
  id,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [internalValue, setInternalValue] = useState(value);

  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const isPassword = type === "password";
  const actualType = isPassword && showPassword ? "text" : type;
  const hasError = invalid || !!errorMessage;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
    onChange?.(e);
  };

  const handleClear = () => {
    const syntheticEvent = {
      target: { value: "" },
      currentTarget: { value: "" },
    } as React.ChangeEvent<HTMLInputElement>;
    setInternalValue("");
    onChange?.(syntheticEvent);
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const sizeClasses = {
    sm: "px-3 py-2 text-sm rounded-lg",
    md: "px-4 py-2.5 text-base rounded-xl",
    lg: "px-5 py-3 text-lg rounded-2xl",
  };
  const getVariantClasses = () => {
    const baseClasses =
      "w-full transition-all duration-200 border focus:outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500";

    switch (variant) {
      case "filled":
        return `${baseClasses} bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 focus:shadow-[0_0_8px_rgba(168,85,247,0.6)]`;
      case "ghost":
        return `${baseClasses} bg-transparent border border-gray-200 dark:border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 focus:shadow-[0_0_8px_rgba(168,85,247,0.6)]`;
      default: // outlined
        return `${baseClasses} bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 shadow-sm focus:shadow-[0_0_8px_rgba(168,85,247,0.6)]`;
    }
  };

  const inputClasses = `
    ${getVariantClasses()}
    ${sizeClasses[size]}
    ${
      hasError
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
        : ""
    }
    ${
      disabled
        ? "bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60"
        : ""
    }
    text-gray-900 dark:text-gray-100
    pr-12
  `;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className={`block text-sm font-medium mb-1.5 ${
            disabled
              ? "text-gray-400 dark:text-gray-500"
              : "text-gray-700 dark:text-gray-200"
          }`}
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={inputId}
          type={actualType}
          value={internalValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          className={inputClasses}
          aria-describedby={
            helperText
              ? `${inputId}-helper`
              : errorMessage
              ? `${inputId}-error`
              : undefined
          }
          aria-invalid={hasError}
        />

        <div className="absolute inset-y-0 right-3 flex items-center space-x-2">
          {loading && (
            <Loader2 className="h-5 w-5 text-gray-400 dark:text-gray-500 animate-spin" />
          )}
          {!loading && showClear && internalValue && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
              aria-label="Clear input"
            >
              <X className="h-5 w-5" />
            </button>
          )}
          {!loading && showPasswordToggle && isPassword && !disabled && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          )}
        </div>
      </div>

      {errorMessage && (
        <p
          id={`${inputId}-error`}
          className="mt-2 text-sm text-red-600 dark:text-red-400 font-medium"
        >
          {errorMessage}
        </p>
      )}
      {!errorMessage && helperText && (
        <p
          id={`${inputId}-helper`}
          className="mt-2 text-sm text-gray-500 dark:text-gray-400"
        >
          {helperText}
        </p>
      )}
    </div>
  );
};

export default InputField;
