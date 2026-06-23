interface IoTMetricCardProps {
  label: string;
  value: string;
  unit?: string;
  status?: string;
  icon?: React.ReactNode;
  className?: string;
}

export default function IoTMetricCard({
  label,
  value,
  unit,
  status,
  icon,
  className = "",
}: IoTMetricCardProps) {
  return (
    <div
      className={`glass rounded-xl p-5 border border-white/40 flex flex-col gap-2 ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-label-sm text-on-surface-variant uppercase tracking-wider">
          {label}
        </span>
        {icon}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="font-heading text-3xl font-bold text-primary-container">
          {value}
        </span>
        {unit && (
          <span className="text-sm text-muted-slate font-medium">{unit}</span>
        )}
      </div>
      {status && (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-fresh-green">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          {status}
        </span>
      )}
    </div>
  );
}
