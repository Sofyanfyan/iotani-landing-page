interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  isLast?: boolean;
  className?: string;
}

export default function ProcessStep({
  number,
  title,
  description,
  isLast = false,
  className = "",
}: ProcessStepProps) {
  return (
    <div className={`flex gap-4 ${className}`}>
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-lime-accent text-inverse-surface flex items-center justify-center font-bold text-sm shrink-0">
          {number}
        </div>
        {!isLast && (
          <div className="w-px flex-1 border-l-2 border-dashed border-outline-variant mt-2" />
        )}
      </div>
      <div className="pb-8">
        <h4 className="font-heading text-lg font-bold text-on-surface mb-1">
          {title}
        </h4>
        <p className="text-body-md text-on-surface-variant">{description}</p>
      </div>
    </div>
  );
}
