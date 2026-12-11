import { RotateCcw } from 'lucide-react';
import type {
  EmiFieldName,
  EmiFormValues,
  EmiValidationErrors,
  LoanPreset,
} from '../types/emi';
import {
  formatIndianInputNumber,
  formatIndianUnitLabel,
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
  onFieldBlur: (field: EmiFieldName) => void;
  onReset: () => void;
  onSelectPreset: (preset: LoanPreset) => void;
}

const LOAN_AMOUNT_SLIDER = {
  min: 50_000,
  max: 2_00_00_000,
  step: 25_000,
  minLabel: '₹50K',
  maxLabel: '₹2 Cr',
};

const INTEREST_RATE_SLIDER = {
  min: 0,
  max: 24,
  step: 0.1,
  minLabel: '0%',
  maxLabel: '24%',
};

const TENURE_SLIDER = {
  min: 1,
  max: 30,
  step: 1,
  minLabel: '1 Yr',
  maxLabel: '30 Yrs',
};

export function LoanInputForm({
  values,
  errors,
  presets,
  activePresetId,
  onFieldChange,
  onFieldBlur,
  onReset,
  onSelectPreset,
}: LoanInputFormProps) {
  const parsedAmount = parseNumericInput(values.loanAmount, true);
  const amountNumeric = parsedAmount.kind === 'valid' ? parsedAmount.value : null;
  const amountReadout =
    amountNumeric !== null && amountNumeric > 0
      ? formatIndianUnitLabel(amountNumeric)
      : null;

  const parsedRate = parseNumericInput(values.annualInterestRate, false);
  const rateNumeric = parsedRate.kind === 'valid' ? parsedRate.value : null;
  const rateReadout =
    rateNumeric !== null && rateNumeric >= 0
      ? rateNumeric === 0
        ? '0% Interest-Free'
        : `${rateNumeric}% p.a.`
      : null;

  const parsedTenure = parseNumericInput(values.tenureYears, false);
  const tenureNumeric = parsedTenure.kind === 'valid' ? parsedTenure.value : null;
  const tenureReadout =
    tenureNumeric !== null && tenureNumeric > 0
      ? formatInstallmentCount(tenureNumeric * 12)
      : null;

  return (
    <section
      aria-labelledby="loan-details-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(11,31,58,0.04),0_12px_32px_-16px_rgba(11,31,58,0.08)] sm:p-8"
    >
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2
            id="loan-details-heading"
            className="text-base font-bold tracking-tight text-[#0B1F3A] sm:text-lg"
          >
            Loan Details
          </h2>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Adjust the sliders or type exact figures for instant updates.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-[#0B1F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div
        className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100/80 p-1 sm:grid-cols-4"
        role="group"
        aria-label="Quick loan presets"
      >
        {presets.map((preset) => {
          const isActive = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              aria-pressed={isActive}
              className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                isActive
                  ? 'bg-white text-[#0B1F3A] shadow-[0_1px_2px_rgba(11,31,58,0.08)]'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <form
        onSubmit={(event) => event.preventDefault()}
        noValidate
        className="mt-7 space-y-6"
      >
        <NumberInputField
          id="loan-amount"
          name="loanAmount"
          label="Loan Amount"
          value={values.loanAmount}
          onChange={onFieldChange}
          onBlur={onFieldBlur}
          placeholder="e.g. 25,00,000"
          prefix="₹"
          valueReadout={amountReadout}
          helperText="Enter principal amount in INR (you can type values beyond slider limits)."
          error={errors.loanAmount}
          slider={{
            ...LOAN_AMOUNT_SLIDER,
            numericValue: amountNumeric,
            onSliderChange: (nextVal) =>
              onFieldChange('loanAmount', formatIndianInputNumber(nextVal)),
          }}
        />

        <NumberInputField
          id="annual-interest-rate"
          name="annualInterestRate"
          label="Annual Interest Rate"
          value={values.annualInterestRate}
          onChange={onFieldChange}
          onBlur={onFieldBlur}
          placeholder="e.g. 8.5"
          suffix="% p.a."
          valueReadout={rateReadout}
          helperText="Supports decimal rates (e.g. 8.35%) and 0% interest-free loans."
          error={errors.annualInterestRate}
          slider={{
            ...INTEREST_RATE_SLIDER,
            numericValue: rateNumeric,
            onSliderChange: (nextVal) =>
              onFieldChange('annualInterestRate', String(Number(nextVal.toFixed(2)))),
          }}
        />

        <NumberInputField
          id="loan-tenure"
          name="tenureYears"
          label="Loan Tenure"
          value={values.tenureYears}
          onChange={onFieldChange}
          onBlur={onFieldBlur}
          placeholder="e.g. 20"
          suffix="Years"
          valueReadout={tenureReadout}
          helperText="Total repayment duration in years (fractional years like 1.5 supported)."
          error={errors.tenureYears}
          slider={{
            ...TENURE_SLIDER,
            numericValue: tenureNumeric,
            onSliderChange: (nextVal) =>
              onFieldChange('tenureYears', String(nextVal)),
          }}
        />
      </form>
    </section>
  );
}
