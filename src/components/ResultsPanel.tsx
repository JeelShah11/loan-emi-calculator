import { Calculator } from 'lucide-react';
import type { EmiCalculationResult } from '../types/emi';
import {
  formatINR,
  formatInstallmentCount,
  formatPercent,
} from '../utils/currencyFormatter';
import { BreakdownBar } from './BreakdownBar';
import { SummaryCard } from './SummaryCard';

interface ResultsPanelProps {
  result: EmiCalculationResult | null;
  hasValidationErrors: boolean;
  isStale: boolean;
}

export function ResultsPanel({
  result,
  hasValidationErrors,
  isStale,
}: ResultsPanelProps) {
  if (!result) {
    return (
      <section
        aria-live="polite"
        className="flex h-full min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center"
      >
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]"
          aria-hidden="true"
        >
          <Calculator className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-base font-bold text-[#0B1F3A]">
          {hasValidationErrors
            ? 'Review your loan inputs'
            : 'Ready to calculate your EMI'}
        </h2>
        <p className="mt-1.5 max-w-sm text-sm text-slate-500">
          {hasValidationErrors
            ? 'Correct the highlighted fields on the left and select Calculate EMI to view your repayment summary.'
            : 'Enter a loan amount, annual interest rate, and tenure in years, then select Calculate EMI.'}
        </p>
      </section>
    );
  }

  const tenureSummary = `${formatInstallmentCount(result.totalMonths)} · ${result.annualInterestRate}% p.a.`;

  return (
    <section
      aria-labelledby="repayment-summary-heading"
      aria-live="polite"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="repayment-summary-heading"
          className="text-lg font-bold tracking-tight text-[#0B1F3A]"
        >
          Repayment Summary
        </h2>
        {isStale ? (
          <span className="text-xs font-medium text-[#1D4ED8]">
            Inputs modified · Click Calculate EMI to update
          </span>
        ) : (
          <span className="text-xs font-medium text-slate-500">
            {tenureSummary}
          </span>
        )}
      </div>

      <SummaryCard
        variant="primary"
        label="Monthly EMI"
        value={formatINR(result.monthlyEmi)}
        subtitle={`Fixed monthly installment across ${formatInstallmentCount(result.totalMonths)}`}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SummaryCard
          label="Total Interest Payable"
          value={formatINR(result.totalInterestPayable)}
          subtitle={
            result.annualInterestRate === 0
              ? '0% interest loan — no interest charges'
              : `${formatPercent(result.interestSharePercent)} of total amount payable`
          }
        />

        <SummaryCard
          label="Total Amount Payable"
          value={formatINR(result.totalAmountPayable)}
          subtitle={`Principal (${formatPercent(result.principalSharePercent)}) + Interest`}
        />
      </div>

      <BreakdownBar
        principalAmount={result.principalAmount}
        totalInterestPayable={result.totalInterestPayable}
        principalSharePercent={result.principalSharePercent}
        interestSharePercent={result.interestSharePercent}
      />
    </section>
  );
}
