interface ProgressRingProps {
  value: number; // 0 to 100
  size?: number;
  strokeWidth?: number;
  trackColor?: string;
  progressColor?: string;
  label?: string;
  sublabel?: string;
  labelClassName?: string;
}

export function ProgressRing({
  value,
  size = 88,
  strokeWidth = 8,
  trackColor = '#E2E8F0',
  progressColor = '#0F294A',
  label,
  sublabel,
  labelClassName = 'text-xl font-bold text-slate-900'
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={progressColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className={`tabular-nums leading-none ${labelClassName}`}>
          {label ?? `${clamped}%`}
        </span>
        {sublabel ? (
          <span className="mt-0.5 text-[11px] font-medium text-slate-500">{sublabel}</span>
        ) : null}
      </div>
    </div>
  );
}
