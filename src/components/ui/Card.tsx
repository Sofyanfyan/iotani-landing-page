import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
}

export default function Card({
  children,
  className = "",
  glass = false,
}: CardProps) {
  const base = glass
    ? "glass rounded-xl border border-white/40"
    : "bg-surface-container-lowest rounded-xl border border-primary/8 shadow-[0_2px_12px_rgba(13,99,27,0.08)]";

  return <div className={`${base} ${className}`}>{children}</div>;
}
