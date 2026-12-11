interface SummaryCardProps {
  label: string;
  value: string;
  subtitle?: string;
  variant?: 'primary' | 'default' | 'total';
}

export function SummaryCard({
  label,
  value,
  subtitle,
  variant = 'default',
}: SummaryCardProps) {
  if (variant === 'primary') {
    return (
      <article className="rounded-2xl bg-[#0B1F3A] p-6 text-white ring-1 ring-inset ring-white/10 shadow-[0_12px_32px_-12px_rgba(11,31,58,0.35)] sm:p-7">
        <p className="text-xs font-semibold tracking-wide text-blue-200">
          {label}
        </p>

        <p className="mt-2 font-mono text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl">
          {value}
        </p>

        {subtitle ? (
          <p className="mt-2.5 text-xs text-slate-300 sm:text-sm">
            {subtitle}
          </p>
        ) : null}
      </article>
    );
  }

  if (variant === 'total') {
    return (
      <article className="flex flex-col justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-[0_1px_2px_rgba(11,31,58,0.04),0_8px_24px_-16px_rgba(11,31,58,0.08)] sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-wide text-slate-500">
            {label}
          </p>
          {subtitle ? (
            <p className="mt-0.5 text-xs text-slate-400">
              {subtitle}
            </p>
          ) : null}
        </div>
        <p className="font-mono text-xl font-semibold tabular-nums tracking-tight text-[#0B1F3A] sm:text-2xl">
          {value}
        </p>
      </article>
    );
  }

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(11,31,58,0.04),0_8px_24px_-16px_rgba(11,31,58,0.08)] sm:p-6">
      <p className="text-xs font-semibold tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-2 font-mono text-lg font-semibold tabular-nums tracking-tight text-[#0B1F3A] sm:text-xl">
        {value}
      </p>

      {subtitle ? (
        <p className="mt-1.5 text-xs text-slate-500">
          {subtitle}
        </p>
      ) : null}
    </article>
  );
}
