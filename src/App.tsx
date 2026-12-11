import { useState, type FormEvent } from 'react';
import { Header } from './components/Header';
import { LoanInputForm } from './components/LoanInputForm';
import { ResultsPanel } from './components/ResultsPanel';
import type {
  EmiCalculationResult,
  EmiFieldName,
  EmiFormValues,
  EmiValidationErrors,
  LoanPreset,
} from './types/emi';
import { calculateEmi, validateEmiInputs } from './utils/emiCalculator';

const LOAN_PRESETS: LoanPreset[] = [
  {
    id: 'home-loan',
    label: 'Home Loan',
    values: {
      loanAmount: '2500000',
      annualInterestRate: '8.5',
      tenureYears: '20',
    },
  },
  {
    id: 'personal-loan',
    label: 'Personal Loan',
    values: {
      loanAmount: '500000',
      annualInterestRate: '11.5',
      tenureYears: '5',
    },
  },
  {
    id: 'zero-interest',
    label: '0% Interest',
    values: {
      loanAmount: '600000',
      annualInterestRate: '0',
      tenureYears: '5',
    },
  },
];

const INITIAL_PRESET = LOAN_PRESETS[0];

const EMPTY_FORM_VALUES: EmiFormValues = {
  loanAmount: '',
  annualInterestRate: '',
  tenureYears: '',
};

function computeInitialResult(): EmiCalculationResult | null {
  const outcome = validateEmiInputs(INITIAL_PRESET.values);
  return outcome.isValid ? calculateEmi(outcome.parsedInput) : null;
}

function areFormValuesEqual(a: EmiFormValues, b: EmiFormValues): boolean {
  return (
    a.loanAmount.trim() === b.loanAmount.trim() &&
    a.annualInterestRate.trim() === b.annualInterestRate.trim() &&
    a.tenureYears.trim() === b.tenureYears.trim()
  );
}

export default function App() {
  const [formValues, setFormValues] = useState<EmiFormValues>(INITIAL_PRESET.values);
  const [errors, setErrors] = useState<EmiValidationErrors>({});
  const [result, setResult] = useState<EmiCalculationResult | null>(computeInitialResult);
  const [lastCalculatedValues, setLastCalculatedValues] = useState<EmiFormValues | null>(
    INITIAL_PRESET.values,
  );

  const activePresetId =
    LOAN_PRESETS.find((preset) => areFormValuesEqual(preset.values, formValues))?.id ?? null;

  const isStale = Boolean(
    result && lastCalculatedValues && !areFormValuesEqual(formValues, lastCalculatedValues),
  );

  const handleFieldChange = (field: EmiFieldName, value: string) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => {
        const nextErrors = { ...prev };
        delete nextErrors[field];
        return nextErrors;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateEmiInputs(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setResult(null);
      setLastCalculatedValues(null);
      return;
    }

    const calculated = calculateEmi(validation.parsedInput);
    setErrors({});
    setResult(calculated);
    setLastCalculatedValues({ ...formValues });
  };

  const handleSelectPreset = (preset: LoanPreset) => {
    setFormValues(preset.values);
    const validation = validateEmiInputs(preset.values);
    if (validation.isValid) {
      setErrors({});
      setResult(calculateEmi(validation.parsedInput));
      setLastCalculatedValues({ ...preset.values });
    }
  };

  const handleReset = () => {
    setFormValues(EMPTY_FORM_VALUES);
    setErrors({});
    setResult(null);
    setLastCalculatedValues(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B1F3A]">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A] text-balance sm:text-3xl">
            Plan your monthly loan repayments
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Calculate your Equated Monthly Installment (EMI), total interest payable, and overall
            repayment amount using the standard reducing-balance formula.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <LoanInputForm
              values={formValues}
              errors={errors}
              presets={LOAN_PRESETS}
              activePresetId={activePresetId}
              onFieldChange={handleFieldChange}
              onSubmit={handleSubmit}
              onReset={handleReset}
              onSelectPreset={handleSelectPreset}
            />
          </div>

          <div className="lg:col-span-7">
            <ResultsPanel
              result={result}
              hasValidationErrors={Object.keys(errors).length > 0}
              isStale={isStale}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-mono">
            EMI = [P × r × (1 + r)ⁿ] / [(1 + r)ⁿ − 1]
          </p>
          <p>All calculations run locally in your browser · Figures in INR (₹)</p>
        </div>
      </footer>
    </div>
  );
}
