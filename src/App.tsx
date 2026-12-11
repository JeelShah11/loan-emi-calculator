import { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { LoanInputForm } from './components/LoanInputForm';
import { ResultsPanel } from './components/ResultsPanel';
import type {
  EmiFieldName,
  EmiFormValues,
  LoanPreset,
} from './types/emi';
import { formatIndianInputNumber } from './utils/currencyFormatter';
import {
  calculateEmi,
  parseNumericInput,
  validateEmiInputs,
} from './utils/emiCalculator';

const LOAN_PRESETS: LoanPreset[] = [
  {
    id: 'home-loan',
    label: 'Home Loan',
    values: {
      loanAmount: '25,00,000',
      annualInterestRate: '8.5',
      tenureYears: '20',
    },
  },
  {
    id: 'car-loan',
    label: 'Car Loan',
    values: {
      loanAmount: '8,00,000',
      annualInterestRate: '9.2',
      tenureYears: '5',
    },
  },
  {
    id: 'personal-loan',
    label: 'Personal Loan',
    values: {
      loanAmount: '5,00,000',
      annualInterestRate: '11.5',
      tenureYears: '5',
    },
  },
  {
    id: 'zero-interest',
    label: '0% Interest',
    values: {
      loanAmount: '6,00,000',
      annualInterestRate: '0',
      tenureYears: '5',
    },
  },
];

const DEFAULT_VALUES: EmiFormValues = LOAN_PRESETS[0].values;

function normalizeNumericString(value: string, stripCommas = false): string {
  const parsed = parseNumericInput(value, stripCommas);
  return parsed.kind === 'valid' ? String(parsed.value) : value.trim();
}

function matchesPreset(current: EmiFormValues, preset: LoanPreset): boolean {
  return (
    normalizeNumericString(current.loanAmount, true) ===
      normalizeNumericString(preset.values.loanAmount, true) &&
    normalizeNumericString(current.annualInterestRate) ===
      normalizeNumericString(preset.values.annualInterestRate) &&
    normalizeNumericString(current.tenureYears) ===
      normalizeNumericString(preset.values.tenureYears)
  );
}

export default function App() {
  const [formValues, setFormValues] = useState<EmiFormValues>(DEFAULT_VALUES);

  const validation = useMemo(() => validateEmiInputs(formValues), [formValues]);

  const calculationResult = useMemo(() => {
    if (!validation.isValid) {
      return null;
    }
    return calculateEmi(validation.parsedInput);
  }, [validation]);

  const activePresetId = useMemo(
    () => LOAN_PRESETS.find((preset) => matchesPreset(formValues, preset))?.id ?? null,
    [formValues],
  );

  const handleFieldChange = (field: EmiFieldName, value: string) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFieldBlur = (field: EmiFieldName) => {
    if (field !== 'loanAmount') {
      return;
    }

    const parsed = parseNumericInput(formValues.loanAmount, true);
    if (parsed.kind === 'valid' && parsed.value > 0) {
      setFormValues((prev) => ({
        ...prev,
        loanAmount: formatIndianInputNumber(parsed.value),
      }));
    }
  };

  const handleSelectPreset = (preset: LoanPreset) => {
    setFormValues({ ...preset.values });
  };

  const handleReset = () => {
    setFormValues({ ...DEFAULT_VALUES });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8FB] text-[#0B1F3A]">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl">
            Plan your loan with confidence.
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Estimate your monthly EMI, total interest outlay, and complete repayment schedule in
            real time using the standard reducing-balance method.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-6">
            <LoanInputForm
              values={formValues}
              errors={validation.errors}
              presets={LOAN_PRESETS}
              activePresetId={activePresetId}
              onFieldChange={handleFieldChange}
              onFieldBlur={handleFieldBlur}
              onReset={handleReset}
              onSelectPreset={handleSelectPreset}
            />
          </div>

          <div className="lg:col-span-6">
            <ResultsPanel
              result={calculationResult}
              errorCount={Object.keys(validation.errors).length}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200/70 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-mono">
            EMI = [P × r × (1 + r)ⁿ] / [(1 + r)ⁿ − 1]
          </p>
          <p>FinCalc · Instant client-side calculation in INR (₹)</p>
        </div>
      </footer>
    </div>
  );
}
