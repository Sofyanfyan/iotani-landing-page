import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-container text-on-primary font-semibold hover:bg-primary transition-colors",
  secondary:
    "bg-lime-accent text-inverse-surface font-semibold hover:brightness-95 transition-colors",
  ghost:
    "bg-transparent text-primary-container border-2 border-primary-container font-semibold hover:bg-primary-container hover:text-on-primary transition-colors",
};

export default function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm leading-none cursor-pointer ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
