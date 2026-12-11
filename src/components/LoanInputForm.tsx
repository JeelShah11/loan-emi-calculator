import type { FormEvent } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import type {
  EmiFieldName,
  EmiFormValues,
  EmiValidationErrors,
  LoanPreset,
} from '../types/emi';
import {
  formatIndianUnitLabel,
  formatINRWhole,
  formatInstallmentCount,
} from '../utils/currencyFormatter';
import { parseNumericInput } from '../utils/emiCalculator';
import { NumberInputField } from './NumberInputField';

interface LoanInputFormProps {
  values: EmiFormValues;
  errors: EmiValidationErrors;
  presets: LoanPreset[];
  activePresetId: string | null;
  onFieldChange: (field: EmiFieldName, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
  onSelectPreset: (preset: LoanPreset) => void;
}

export function LoanInputForm({
  values,
  errors,
  presets,
  activePresetId,
  onFieldChange,
  onSubmit,
  onReset,
  onSelectPreset,
}: LoanInputFormProps) {
  const parsedAmount = parseNumericInput(values.loanAmount, true);
  const amountUnitLabel =
    parsedAmount.kind === 'valid' && parsedAmount.value > 0
      ? formatIndianUnitLabel(parsedAmount.value)
      : null;
  const amountHelperText =
    parsedAmount.kind === 'valid' && parsedAmount.value > 0
      ? amountUnitLabel
        ? `${formatINRWhole(parsedAmount.value)} · ${amountUnitLabel}`
        : formatINRWhole(parsedAmount.value)
      : 'Enter the principal amount in Indian Rupees.';

  const parsedTenure = parseNumericInput(values.tenureYears, false);
  const tenureHelperText =
    parsedTenure.kind === 'valid' && parsedTenure.value > 0
      ? `Equivalent to ${formatInstallmentCount(parsedTenure.value * 12)} of installments.`
      : 'Enter total repayment period in years (e.g., 5 or 10).';

  return (
    <section
      aria-labelledby="loan-parameters-heading"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2
            id="loan-parameters-heading"
            className="text-lg font-bold tracking-tight text-[#0B1F3A]"
          >
            Loan Parameters
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Enter your loan details to compute monthly installments and total cost.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Sample loan presets">
          {presets.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1 ${
                  isActive
                    ? 'bg-blue-50 text-[#1D4ED8] ring-1 ring-inset ring-blue-200'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <NumberInputField
          id="loan-amount"
          name="loanAmount"
          label="Loan Amount (INR)"
          value={values.loanAmount}
          onChange={onFieldChange}
          placeholder="e.g. 1000000"
          prefix="₹"
          helperText={amountHelperText}
          error={errors.loanAmount}
        />

        <NumberInputField
          id="annual-interest-rate"
          name="annualInterestRate"
          label="Annual Interest Rate (%)"
          value={values.annualInterestRate}
          onChange={onFieldChange}
          placeholder="e.g. 8.5"
          suffix="% p.a."
          helperText="Enter 0 for interest-free (0%) financing."
          error={errors.annualInterestRate}
        />

        <NumberInputField
          id="loan-tenure"
          name="tenureYears"
          label="Loan Tenure (Years)"
          value={values.tenureYears}
          onChange={onFieldChange}
          placeholder="e.g. 10"
          suffix="Years"
          helperText={tenureHelperText}
          error={errors.tenureYears}
        />

        <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#133159] active:bg-[#071529] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            <span>Calculate EMI</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 hover:text-[#0B1F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </form>
    </section>
  );
}
