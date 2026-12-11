const inrCurrencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const inrWholeNumberFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const indianNumberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 2,
});

/**
 * Formats a numeric value in Indian Rupee (INR) currency format with exact paise
 * using the en-IN grouping convention (e.g., ₹10,00,000.00).
 */
export function formatINR(amount: number): string {
  const safeAmount = Object.is(amount, -0) || amount === 0 ? 0 : amount;
  return inrCurrencyFormatter.format(safeAmount);
}

/**
 * Formats a numeric value in Indian Rupee format rounded to whole rupees
 * (e.g., ₹10,00,000) for compact inline hints.
 */
export function formatINRWhole(amount: number): string {
  const safeAmount = Object.is(amount, -0) || amount === 0 ? 0 : amount;
  return inrWholeNumberFormatter.format(safeAmount);
}

/**
 * Formats a plain number using Indian grouping commas without currency symbol
 * (e.g., 2500000 -> "25,00,000") for display inside the Loan Amount input field.
 */
export function formatIndianInputNumber(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '';
  }
  const safeAmount = Object.is(amount, -0) || amount === 0 ? 0 : amount;
  return indianNumberFormatter.format(safeAmount);
}

/**
 * Formats a rupee figure into a compact Indian notation suitable for chart centers
 * (e.g., ₹52.07 L, ₹1.25 Cr, ₹85.5 K).
 */
export function formatCompactINR(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '₹0';
  }
  const safeAmount = Math.max(0, amount);

  if (safeAmount >= 1_00_00_000) {
    return `₹${(safeAmount / 1_00_00_000).toFixed(2)} Cr`;
  }
  if (safeAmount >= 1_00_000) {
    return `₹${(safeAmount / 1_00_000).toFixed(2)} L`;
  }
  if (safeAmount >= 1_000) {
    return `₹${(safeAmount / 1_000).toFixed(1)} K`;
  }
  return formatINRWhole(safeAmount);
}

/**
 * Returns a human-readable Indian unit label (Thousand, Lakh, Crore)
 * to help users confirm large loan principals at a glance.
 */
export function formatIndianUnitLabel(amount: number): string | null {
  if (!Number.isFinite(amount) || amount <= 0) {
    return null;
  }

  if (amount >= 1_00_00_000) {
    const crores = amount / 1_00_00_000;
    const formatted = Number(crores.toFixed(2));
    return `${formatted} ${formatted === 1 ? 'Crore' : 'Crores'}`;
  }

  if (amount >= 1_00_000) {
    const lakhs = amount / 1_00_000;
    const formatted = Number(lakhs.toFixed(2));
    return `${formatted} ${formatted === 1 ? 'Lakh' : 'Lakhs'}`;
  }

  if (amount >= 1_000) {
    const thousands = amount / 1_000;
    const formatted = Number(thousands.toFixed(2));
    return `${formatted} Thousand`;
  }

  return null;
}

/**
 * Formats a percentage value cleanly with 1 decimal place.
 */
export function formatPercent(value: number): string {
  if (!Number.isFinite(value)) {
    return '0.0%';
  }
  return `${value.toFixed(1)}%`;
}

/**
 * Formats monthly installment counts cleanly, handling fractional year inputs gracefully.
 */
export function formatInstallmentCount(totalMonths: number): string {
  const rounded = Math.round(totalMonths * 100) / 100;
  const display = Number.isInteger(rounded) ? rounded.toString() : rounded.toFixed(1);
  return `${display} ${rounded === 1 ? 'month' : 'months'}`;
}
