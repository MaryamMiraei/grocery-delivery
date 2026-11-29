import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

const Button = ({
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  type,
  icon,
  ...props
}: ButtonProps) => {
  const variants = {
    primary: "text-white bg-app-green hover:bg-app-green-light",
    secondary:
      "bg-app-cream text-app-text hover:bg-app-cream-dark border border-slate-400",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      className={`
        disabled:cursor-not-allowed disabled:opacity-50 rounded-sm text-sm tracking-tight px-3 py-2 font-medium drop-shadow-xl cursor-pointer flex items-center gap-2 w-full sm:w-auto justify-center
        ${variants[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      <div className="flex items-center gap-2">
        <div>{icon}</div>
        <p>{children}</p>
      </div>
    </button>
  );
};

export default Button;
