interface SummaryCardProps {
  label: string;
  value: string;
  subtitle?: string;
  variant?: 'primary' | 'default';
}

export function SummaryCard({
  label,
  value,
  subtitle,
  variant = 'default',
}: SummaryCardProps) {
  const isPrimary = variant === 'primary';

  return (
    <article
      className={`rounded-xl p-6 transition-colors duration-150 ${
        isPrimary
          ? 'bg-[#0B1F3A] text-white'
          : 'border border-slate-200 bg-white text-[#0B1F3A]'
      }`}
    >
      <p
        className={`text-xs font-semibold tracking-wide ${
          isPrimary ? 'text-blue-200' : 'text-slate-500'
        }`}
      >
        {label}
      </p>

      <p
        className={`mt-2.5 font-mono font-semibold tabular-nums tracking-tight break-all ${
          isPrimary
            ? 'text-3xl text-white sm:text-4xl'
            : 'text-xl text-[#0B1F3A] sm:text-2xl'
        }`}
      >
        {value}
      </p>

      {subtitle ? (
        <p
          className={`mt-2 text-xs ${
            isPrimary ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </article>
  );
}
