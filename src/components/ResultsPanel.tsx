import { AlertCircle } from 'lucide-react';
import type { EmiCalculationResult } from '../types/emi';
import {
  formatINR,
  formatInstallmentCount,
  formatPercent,
} from '../utils/currencyFormatter';
import { RepaymentDonutChart } from './RepaymentDonutChart';
import { SummaryCard } from './SummaryCard';

interface ResultsPanelProps {
  result: EmiCalculationResult | null;
  errorCount: number;
}

export function ResultsPanel({ result, errorCount }: ResultsPanelProps) {
  if (!result) {
    return (
      <section
        aria-live="polite"
        className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/80 p-8 text-center"
      >
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]"
          aria-hidden="true"
        >
          <AlertCircle className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-base font-bold text-[#0B1F3A]">
          {errorCount > 0
            ? 'Enter valid loan details to view EMI'
            : 'Ready to calculate your EMI'}
        </h2>
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500">
          {errorCount > 0
            ? `Please resolve the ${errorCount === 1 ? 'highlighted input' : `${errorCount} highlighted inputs`} on the left. Your monthly EMI and repayment breakdown will update automatically.`
            : 'Provide a loan amount, annual interest rate, and tenure in years to see your instant repayment summary.'}
        </p>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="emi-summary-heading"
      aria-live="polite"
      className="flex flex-col gap-4"
    >
      <h2 id="emi-summary-heading" className="sr-only">
        EMI Summary and Repayment Breakdown
      </h2>

      <SummaryCard
        variant="primary"
        label="Monthly EMI"
        value={formatINR(result.monthlyEmi)}
        subtitle={`Fixed monthly installment for ${formatInstallmentCount(result.totalMonths)} at ${result.annualInterestRate}% p.a.`}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SummaryCard
          label="Total Principal Amount"
          value={formatINR(result.principalAmount)}
          subtitle={`${formatPercent(result.principalSharePercent)} of total amount payable`}
        />

        <SummaryCard
          label="Total Interest Payable"
          value={formatINR(result.totalInterestPayable)}
          subtitle={
            result.annualInterestRate === 0
              ? '0% interest-free loan — no interest charges'
              : `${formatPercent(result.interestSharePercent)} of total amount payable`
          }
        />
      </div>

      <SummaryCard
        variant="total"
        label="Total Amount Payable"
        value={formatINR(result.totalAmountPayable)}
        subtitle="Principal amount plus total interest over the loan tenure"
      />

      <RepaymentDonutChart
        principalAmount={result.principalAmount}
        totalInterestPayable={result.totalInterestPayable}
        totalAmountPayable={result.totalAmountPayable}
        principalSharePercent={result.principalSharePercent}
        interestSharePercent={result.interestSharePercent}
      />
    </section>
  );
}
