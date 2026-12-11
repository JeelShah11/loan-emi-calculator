import {
  formatCompactINR,
  formatINR,
  formatPercent,
} from '../utils/currencyFormatter';

interface RepaymentDonutChartProps {
  principalAmount: number;
  totalInterestPayable: number;
  totalAmountPayable: number;
  principalSharePercent: number;
  interestSharePercent: number;
}

const CHART_SIZE = 176;
const STROKE_WIDTH = 22;
const CENTER = CHART_SIZE / 2;
const RADIUS = (CHART_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function RepaymentDonutChart({
  principalAmount,
  totalInterestPayable,
  totalAmountPayable,
  principalSharePercent,
  interestSharePercent,
}: RepaymentDonutChartProps) {
  const clampedPrincipal = Math.min(100, Math.max(0, principalSharePercent));
  const clampedInterest = Math.min(100, Math.max(0, interestSharePercent));

  const principalArcLength = (clampedPrincipal / 100) * CIRCUMFERENCE;
  const interestArcLength = (clampedInterest / 100) * CIRCUMFERENCE;

  const interestToPrincipalRatio =
    principalAmount > 0 ? totalInterestPayable / principalAmount : 0;

  return (
    <section
      aria-labelledby="repayment-breakdown-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(11,31,58,0.04),0_12px_32px_-16px_rgba(11,31,58,0.08)]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3
          id="repayment-breakdown-heading"
          className="text-sm font-bold tracking-tight text-[#0B1F3A]"
        >
          Repayment Breakdown
        </h3>
        <span className="text-xs font-medium text-slate-500">
          Principal vs. Total Interest
        </span>
      </div>

      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
        <div className="relative flex shrink-0 items-center justify-center">
          <svg
            width={CHART_SIZE}
            height={CHART_SIZE}
            viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`}
            role="img"
            aria-label={`Donut chart showing ${formatPercent(clampedPrincipal)} principal and ${formatPercent(clampedInterest)} interest`}
            className="block"
          >
            {/* Base track */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth={STROKE_WIDTH}
            />

            {/* Principal segment (Deep Navy) */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              stroke="#0B1F3A"
              strokeWidth={STROKE_WIDTH}
              strokeDasharray={`${principalArcLength} ${CIRCUMFERENCE}`}
              strokeDashoffset={0}
              transform={`rotate(-90 ${CENTER} ${CENTER})`}
              className="transition-[stroke-dasharray,stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none"
            />

            {/* Interest segment (Cobalt Blue) */}
            {clampedInterest > 0 ? (
              <circle
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
                fill="none"
                stroke="#2563EB"
                strokeWidth={STROKE_WIDTH}
                strokeDasharray={`${interestArcLength} ${CIRCUMFERENCE}`}
                strokeDashoffset={-principalArcLength}
                transform={`rotate(-90 ${CENTER} ${CENTER})`}
                className="transition-[stroke-dasharray,stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none"
              />
            ) : null}
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <span className="text-[11px] font-medium text-slate-500">
              Total Payable
            </span>
            <span className="mt-0.5 font-mono text-base font-semibold tabular-nums tracking-tight text-[#0B1F3A]">
              {formatCompactINR(totalAmountPayable)}
            </span>
          </div>
        </div>

        <div className="w-full min-w-0 flex-1 space-y-4">
          <dl className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <dt className="flex items-center gap-2.5 text-sm font-medium text-slate-600">
                <span
                  className="h-3 w-3 rounded-xs bg-[#0B1F3A] shrink-0"
                  aria-hidden="true"
                />
                <span>Principal Amount</span>
              </dt>
              <dd className="text-right">
                <span className="block font-mono text-sm font-semibold tabular-nums text-[#0B1F3A]">
                  {formatPercent(clampedPrincipal)}
                </span>
                <span className="block font-mono text-xs tabular-nums text-slate-500">
                  {formatINR(principalAmount)}
                </span>
              </dd>
            </div>

            <div className="flex items-start justify-between gap-3">
              <dt className="flex items-center gap-2.5 text-sm font-medium text-slate-600">
                <span
                  className="h-3 w-3 rounded-xs bg-[#2563EB] shrink-0"
                  aria-hidden="true"
                />
                <span>Total Interest</span>
              </dt>
              <dd className="text-right">
                <span className="block font-mono text-sm font-semibold tabular-nums text-[#0B1F3A]">
                  {formatPercent(clampedInterest)}
                </span>
                <span className="block font-mono text-xs tabular-nums text-slate-500">
                  {formatINR(totalInterestPayable)}
                </span>
              </dd>
            </div>
          </dl>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span>Interest-to-Principal Ratio</span>
            <span className="font-mono font-semibold tabular-nums text-[#0B1F3A]">
              {interestToPrincipalRatio.toFixed(2)}×
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
