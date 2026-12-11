import type { ChangeEvent } from 'react';
import { AlertCircle } from 'lucide-react';
import type { EmiFieldName } from '../types/emi';

interface NumberInputFieldProps {
  id: string;
  name: EmiFieldName;
  label: string;
  value: string;
  onChange: (name: EmiFieldName, value: string) => void;
  placeholder: string;
  prefix?: string;
  suffix?: string;
  helperText?: string;
  error?: string;
}

export function NumberInputField({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  prefix,
  suffix,
  helperText,
  error,
}: NumberInputFieldProps) {
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  const describedBy = error
    ? errorId
    : helperText
      ? helperId
      : undefined;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(name, event.target.value);
  };

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#0B1F3A]"
      >
        {label}
      </label>

      <div
        className={`flex h-12 items-center rounded-lg border bg-white transition-colors duration-150 ${
          error
            ? 'border-red-600 focus-within:border-red-600 focus-within:ring-3 focus-within:ring-red-600/15'
            : 'border-slate-300 hover:border-slate-400 focus-within:border-[#2563EB] focus-within:ring-3 focus-within:ring-[#2563EB]/15'
        }`}
      >
        {prefix ? (
          <span
            className="select-none pl-3.5 pr-2 text-sm font-semibold text-slate-500"
            aria-hidden="true"
          >
            {prefix}
          </span>
        ) : null}

        <input
          id={id}
          name={name}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`h-full w-full bg-transparent font-mono text-base font-medium tabular-nums text-[#0B1F3A] placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:outline-none ${
            prefix ? 'pl-0' : 'pl-3.5'
          } ${suffix ? 'pr-2' : 'pr-3.5'}`}
        />

        {suffix ? (
          <span
            className="select-none pr-3.5 pl-1 text-sm font-medium text-slate-500 whitespace-nowrap shrink-0"
            aria-hidden="true"
          >
            {suffix}
          </span>
        ) : null}
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-slate-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
