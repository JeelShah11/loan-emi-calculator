import type {
  EmiCalculationInput,
  EmiCalculationResult,
  EmiFormValues,
  EmiValidationErrors,
  ValidationOutcome,
} from '../types/emi';

type ParsedNumber =
  | { kind: 'empty' }
  | { kind: 'invalid' }
  | { kind: 'valid'; value: number };

const STRICT_NUMBER_PATTERN = /^[+-]?(\d+(\.\d+)?|\.\d+)$/;

/**
 * Parses a raw user input string into a finite number without permitting
 * partial parses (such as "12abc") or non-finite tokens ("Infinity", "NaN").
 */
export function parseNumericInput(rawValue: string, allowCommas = false): ParsedNumber {
  const trimmed = rawValue.trim();

  if (trimmed.length === 0) {
    return { kind: 'empty' };
  }

  const normalized = allowCommas ? trimmed.replace(/,/g, '') : trimmed;

  if (!STRICT_NUMBER_PATTERN.test(normalized)) {
    return { kind: 'invalid' };
  }

  const value = Number(normalized);

  if (!Number.isFinite(value)) {
    return { kind: 'invalid' };
  }

  return { kind: 'valid', value };
}

/**
 * Validates raw form inputs against all business rules:
 * - Loan amount must be a valid number greater than 0.
 * - Annual interest rate must be a valid number greater than or equal to 0.
 * - Loan tenure (years) must be a valid number greater than 0.
 * - Also guards against numeric overflow on extreme combinations.
 */
export function validateEmiInputs(values: EmiFormValues): ValidationOutcome {
  const errors: EmiValidationErrors = {};

  const parsedLoanAmount = parseNumericInput(values.loanAmount, true);
  if (parsedLoanAmount.kind === 'empty') {
    errors.loanAmount = 'Loan amount is required.';
  } else if (parsedLoanAmount.kind === 'invalid') {
    errors.loanAmount = 'Enter a valid numeric loan amount.';
  } else if (parsedLoanAmount.value <= 0) {
    errors.loanAmount = 'Loan amount must be greater than zero.';
  }

  const parsedRate = parseNumericInput(values.annualInterestRate, false);
  if (parsedRate.kind === 'empty') {
    errors.annualInterestRate = 'Annual interest rate is required.';
  } else if (parsedRate.kind === 'invalid') {
    errors.annualInterestRate = 'Enter a valid numeric interest rate.';
  } else if (parsedRate.value < 0) {
    errors.annualInterestRate = 'Interest rate cannot be negative.';
  }

  const parsedTenure = parseNumericInput(values.tenureYears, false);
  if (parsedTenure.kind === 'empty') {
    errors.tenureYears = 'Loan tenure is required.';
  } else if (parsedTenure.kind === 'invalid') {
    errors.tenureYears = 'Enter a valid numeric tenure in years.';
  } else if (parsedTenure.value <= 0) {
    errors.tenureYears = 'Loan tenure must be greater than zero.';
  }

  if (
    Object.keys(errors).length > 0 ||
    parsedLoanAmount.kind !== 'valid' ||
    parsedRate.kind !== 'valid' ||
    parsedTenure.kind !== 'valid'
  ) {
    return {
      isValid: false,
      parsedInput: null,
      errors,
    };
  }

  const parsedInput: EmiCalculationInput = {
    loanAmount: parsedLoanAmount.value,
    annualInterestRate: parsedRate.value,
    tenureYears: parsedTenure.value,
  };

  // Verify the calculation does not overflow IEEE-754 finite bounds
  const previewResult = calculateEmi(parsedInput);
  if (
    !Number.isFinite(previewResult.monthlyEmi) ||
    !Number.isFinite(previewResult.totalAmountPayable) ||
    !Number.isFinite(previewResult.totalInterestPayable)
  ) {
    errors.tenureYears = 'The entered rate and tenure exceed calculable limits.';
    return {
      isValid: false,
      parsedInput: null,
      errors,
    };
  }

  return {
    isValid: true,
    parsedInput,
    errors: {},
  };
}

/**
 * Calculates Monthly EMI, Total Interest Payable, and Total Amount Payable
 * using the standard reducing-balance EMI formula:
 *
 *   EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]
 *
 * Where:
 *   P = Principal loan amount
 *   r = Monthly interest rate = (annualInterestRate / 12) / 100
 *   n = Total number of monthly installments = tenureYears × 12
 *
 * When annualInterestRate === 0, EMI simplifies to P / n with zero interest.
 */
export function calculateEmi(input: EmiCalculationInput): EmiCalculationResult {
  const { loanAmount, annualInterestRate, tenureYears } = input;

  if (loanAmount <= 0 || !Number.isFinite(loanAmount)) {
    throw new RangeError('Loan amount must be a finite number greater than zero.');
  }
  if (annualInterestRate < 0 || !Number.isFinite(annualInterestRate)) {
    throw new RangeError('Annual interest rate must be a finite non-negative number.');
  }
  if (tenureYears <= 0 || !Number.isFinite(tenureYears)) {
    throw new RangeError('Loan tenure must be a finite number greater than zero.');
  }

  const totalMonths = tenureYears * 12;

  let monthlyEmi: number;
  let totalAmountPayable: number;
  let totalInterestPayable: number;

  if (annualInterestRate === 0) {
    monthlyEmi = loanAmount / totalMonths;
    totalAmountPayable = loanAmount;
    totalInterestPayable = 0;
  } else {
    const monthlyRate = annualInterestRate / 12 / 100;
    // Use expm1/log1p for high numerical accuracy across both small and standard rates
    const denominator = Math.expm1(totalMonths * Math.log1p(monthlyRate));

    if (denominator === 0) {
      monthlyEmi = loanAmount / totalMonths;
      totalAmountPayable = loanAmount;
      totalInterestPayable = 0;
    } else {
      const compoundFactor = 1 + denominator;
      monthlyEmi = (loanAmount * monthlyRate * compoundFactor) / denominator;
      totalAmountPayable = monthlyEmi * totalMonths;
      totalInterestPayable = Math.max(0, totalAmountPayable - loanAmount);
    }
  }

  const principalSharePercent =
    totalAmountPayable > 0 ? (loanAmount / totalAmountPayable) * 100 : 100;
  const interestSharePercent = Math.max(0, 100 - principalSharePercent);

  return {
    principalAmount: loanAmount,
    annualInterestRate,
    tenureYears,
    totalMonths,
    monthlyEmi,
    totalInterestPayable,
    totalAmountPayable,
    principalSharePercent,
    interestSharePercent,
  };
}
