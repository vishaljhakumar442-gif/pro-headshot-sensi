import { ScaleMode } from '../data/devices';

interface SensitivityCardProps {
  label: string;
  subtitle: string;
  value: number;
  scaleMode: ScaleMode;
  animKey: number;
  index: number;
  accent?: 'red' | 'pink' | 'blend';
}

export function SensitivityCard({
  label,
  subtitle,
  value,
  scaleMode,
  animKey,
  index,
  accent = 'blend',
}: SensitivityCardProps) {
  const max = scaleMode;
  const ratio = Math.min(1, Math.max(0, value / max));
  const percent = Math.round(ratio * 100);

  const barGradient =
    accent === 'red'
      ? 'from-[#ff2442] to-[#ff5268]'
      : accent === 'pink'
      ? 'from-[#ff1f8e] to-[#ff63b2]'
      : 'from-[#ff2442] via-[#ff206e] to-[#ff2e93]';

  const intensityText =
    percent >= 88 ? 'Ultra Fast' : percent >= 70 ? 'Balanced' : percent >= 50 ? 'Steady' : 'Precision';

  return (
    <div
      key={`${animKey}-${label}`}
      style={{ animationDelay: `${index * 35}ms` }}
      className="animate-card-in group rounded-2xl bg-[#101016] border border-white/[0.08] hover:border-[#ff2e93]/35 p-4 transition-colors duration-200 flex flex-col justify-between gap-3.5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-[#f5f5f7] leading-snug truncate">
            {label}
          </h3>
          <p className="text-[11px] text-[#8d8d9e] mt-0.5 truncate">
            {subtitle}
          </p>
        </div>
        <span className="text-[11px] font-medium text-[#b8b8c8] shrink-0 whitespace-nowrap tabular-nums">
          {percent}%
        </span>
      </div>

      {/* Big crisp number */}
      <div className="flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <span
            className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {value}
          </span>
          <span className="text-xs font-mono text-[#7c7c8e] tabular-nums">
            / {max}
          </span>
        </div>
        <span className="text-[11px] text-[#ff5c8a] font-medium whitespace-nowrap">
          {intensityText}
        </span>
      </div>

      {/* Progress bar using compositor-only transform: scaleX */}
      <div className="space-y-1.5">
        <div
          className="h-2.5 w-full rounded-full bg-white/[0.07] overflow-hidden"
          role="progressbar"
          aria-label={`${label} sensitivity`}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={value}
        >
          <div
            className={`h-full w-full rounded-full bg-gradient-to-r ${barGradient} origin-left transition-transform duration-300 ease-out`}
            style={{
              transform: `scaleX(${ratio})`,
              boxShadow: '0 0 14px rgba(255, 36, 66, 0.35)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
