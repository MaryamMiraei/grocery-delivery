import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, type = "text", className = "", ...props }, ref) => {
    const isCheckbox = type === "checkbox";
    const isRadio = type === "radio";

    return (
      <div className="flex w-full flex-col">
        {label && !isCheckbox && !isRadio && (
          <label
            htmlFor={id}
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            {label}
          </label>
        )}

        <div className={isCheckbox || isRadio ? "flex items-center gap-2" : ""}>
          <input
            ref={ref}
            id={id}
            type={type}
            className={
              isCheckbox
                ? `h-4 w-4 cursor-pointer accent-[#123c2e] ${className}`
                : isRadio
                  ? `h-4 w-4 cursor-pointer accent-[#193426] ${className}`
                  : `w-full rounded-md border-2 border-slate-500/10 bg-slate-100 px-2 py-1 text-[12px] font-medium outline-none focus-within:ring-1 focus-within:ring-app-green-light ${className}`
            }
            {...props}
          />

          {label && (isCheckbox || isRadio) && (
            <label
              htmlFor={id}
              className="cursor-pointer text-sm font-medium text-slate-700"
            >
              {label}
            </label>
          )}
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
