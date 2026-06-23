import { ReactNode } from "react";

interface BenefitCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export default function BenefitCard({
  icon,
  title,
  description,
  className = "",
}: BenefitCardProps) {
  return (
    <div
      className={`bg-surface-container-lowest rounded-xl p-6 border border-primary/8 ${className}`}
    >
      <div className="w-12 h-12 rounded-lg bg-background-mint flex items-center justify-center text-primary-container mb-4">
        {icon}
      </div>
      <h3 className="font-heading text-lg font-bold text-on-surface mb-2">
        {title}
      </h3>
      <p className="text-body-md text-on-surface-variant">{description}</p>
    </div>
  );
}
