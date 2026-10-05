import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
  error?: string;
  isPassword?: boolean;
  hint?: string;
}

export function InputField({
  label,
  icon,
  error,
  isPassword = false,
  hint,
  id,
  ...rest
}: InputFieldProps) {
  const [visible, setVisible] = useState(false);
  const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="w-full">
      <label htmlFor={inputId} className="mb-1.5 block text-[13px] font-medium text-ink-700">
        {label}
      </label>
      <div
        data-motion-field
        className={`flex items-center gap-2 rounded-xl border bg-white px-4 py-3.5 transition ${
          error ? "border-error-text" : "border-line-200 focus-within:border-forest-700"
        }`}
      >
        {icon && <span className="text-muted-500">{icon}</span>}
        <input
          id={inputId}
          type={isPassword && !visible ? "password" : isPassword ? "text" : rest.type || "text"}
          className="w-full bg-transparent text-[15px] text-ink-900 placeholder:text-muted-400 focus:outline-none"
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="text-muted-500"
            aria-label={visible ? "Hide password" : "Show password"}
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 text-[12px] text-error-text">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-[12px] text-muted-500">{hint}</p>
      ) : null}
    </div>
  );
}
