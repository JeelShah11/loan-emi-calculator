export interface EmiFormValues {
  loanAmount: string;
  annualInterestRate: string;
  tenureYears: string;
}

export type EmiFieldName = keyof EmiFormValues;

export interface EmiCalculationInput {
  loanAmount: number;
  annualInterestRate: number;
  tenureYears: number;
}

export interface EmiCalculationResult {
  principalAmount: number;
  annualInterestRate: number;
  tenureYears: number;
  totalMonths: number;
  monthlyEmi: number;
  totalInterestPayable: number;
  totalAmountPayable: number;
  principalSharePercent: number;
  interestSharePercent: number;
}

export type EmiValidationErrors = Partial<Record<EmiFieldName, string>>;

export type ValidationOutcome =
  | {
      isValid: true;
      parsedInput: EmiCalculationInput;
      errors: EmiValidationErrors;
    }
  | {
      isValid: false;
      parsedInput: null;
      errors: EmiValidationErrors;
    };

export interface LoanPreset {
  id: string;
  label: string;
  values: EmiFormValues;
}
