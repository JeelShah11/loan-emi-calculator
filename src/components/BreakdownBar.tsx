import { formatINR, formatPercent } from '../utils/currencyFormatter';

interface BreakdownBarProps {
  principalAmount: number;
  totalInterestPayable: number;
  principalSharePercent: number;
  interestSharePercent: number;
}

export function BreakdownBar({
  principalAmount,
  totalInterestPayable,
  principalSharePercent,
  interestSharePercent,
}: BreakdownBarProps) {
  const clampedPrincipal = Math.min(100, Math.max(0, principalSharePercent));
  const clampedInterest = Math.min(100, Math.max(0, interestSharePercent));

  return (
    <section
      aria-label="Repayment composition breakdown"
      className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold text-[#0B1F3A]">
          Principal vs. Interest Breakdown
        </h3>
        <span className="text-xs font-medium text-slate-500 font-mono tabular-nums">
          {formatPercent(clampedPrincipal)} Principal · {formatPercent(clampedInterest)} Interest
        </span>
      </div>

      <div
        className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-slate-200"
        role="img"
        aria-label={`Principal accounts for ${formatPercent(clampedPrincipal)} and interest accounts for ${formatPercent(clampedInterest)} of total repayment`}
      >
        <div
          className="h-full bg-[#0B1F3A] transition-all duration-200"
          style={{ width: `${clampedPrincipal}%` }}
        />
        {clampedInterest > 0 ? (
          <div
            className="h-full bg-[#2563EB] transition-all duration-200"
            style={{ width: `${clampedInterest}%` }}
          />
        ) : null}
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-start justify-between gap-3 sm:flex-col sm:gap-1">
          <dt className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <span
              className="h-2.5 w-2.5 rounded-xs bg-[#0B1F3A] shrink-0"
              aria-hidden="true"
            />
            <span>Principal Amount</span>
          </dt>
          <dd className="font-mono text-sm font-semibold tabular-nums text-[#0B1F3A]">
            {formatINR(principalAmount)}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-3 sm:flex-col sm:gap-1">
          <dt className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <span
              className="h-2.5 w-2.5 rounded-xs bg-[#2563EB] shrink-0"
              aria-hidden="true"
            />
            <span>Total Interest</span>
          </dt>
          <dd className="font-mono text-sm font-semibold tabular-nums text-[#0B1F3A]">
            {formatINR(totalInterestPayable)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
