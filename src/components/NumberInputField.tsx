import type { ChangeEvent } from 'react';
import { AlertCircle } from 'lucide-react';
import type { EmiFieldName } from '../types/emi';

export interface RangeSliderConfig {
  min: number;
  max: number;
  step: number;
  minLabel: string;
  maxLabel: string;
  numericValue: number | null;
  onSliderChange: (value: number) => void;
}

interface NumberInputFieldProps {
  id: string;
  name: EmiFieldName;
  label: string;
  value: string;
  onChange: (name: EmiFieldName, value: string) => void;
  onBlur?: (name: EmiFieldName) => void;
  placeholder: string;
  prefix?: string;
  suffix?: string;
  valueReadout?: string | null;
  helperText?: string;
  error?: string;
  slider?: RangeSliderConfig;
}

export function NumberInputField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  prefix,
  suffix,
  valueReadout,
  helperText,
  error,
  slider,
}: NumberInputFieldProps) {
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  const describedBy = error ? errorId : helperText ? helperId : undefined;

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(name, event.target.value);
  };

  const handleInputBlur = () => {
    onBlur?.(name);
  };

  const sliderNumeric =
    slider && slider.numericValue !== null && Number.isFinite(slider.numericValue)
      ? Math.min(slider.max, Math.max(slider.min, slider.numericValue))
      : slider
        ? slider.min
        : 0;

  const sliderFillPercent =
    slider && slider.max > slider.min
      ? ((sliderNumeric - slider.min) / (slider.max - slider.min)) * 100
      : 0;

  return (
    <div className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className="text-sm font-semibold tracking-tight text-[#0B1F3A]"
        >
          {label}
        </label>
        {valueReadout ? (
          <span className="text-xs font-medium text-[#1D4ED8] font-mono tabular-nums whitespace-nowrap shrink-0">
            {valueReadout}
          </span>
        ) : null}
      </div>

      <div
        className={`flex h-12 items-center rounded-xl border bg-slate-50/50 transition-all duration-150 ${
          error
            ? 'border-red-500 bg-red-50/20 focus-within:border-red-600 focus-within:bg-white focus-within:ring-3 focus-within:ring-red-600/15'
            : 'border-slate-200 hover:border-slate-300 focus-within:border-[#2563EB] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#2563EB]/15'
        }`}
      >
        {prefix ? (
          <span
            className="select-none pl-4 pr-1.5 text-sm font-semibold text-slate-500"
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
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`h-full w-full min-w-0 bg-transparent font-mono text-base font-semibold tabular-nums text-[#0B1F3A] placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:outline-none ${
            prefix ? 'pl-0' : 'pl-4'
          } ${suffix ? 'pr-2' : 'pr-4'}`}
        />

        {suffix ? (
          <span
            className="select-none pr-4 pl-2 text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0"
            aria-hidden="true"
          >
            {suffix}
          </span>
        ) : null}
      </div>

      {slider ? (
        <div className="pt-1">
          <div className="relative flex h-6 items-center">
            <div
              className="pointer-events-none relative h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
              aria-hidden="true"
            >
              <div
                className={`h-full rounded-full transition-[width] duration-75 ${
                  error ? 'bg-slate-300' : 'bg-[#2563EB]'
                }`}
                style={{ width: `${sliderFillPercent}%` }}
              />
            </div>
            <input
              type="range"
              min={slider.min}
              max={slider.max}
              step={slider.step}
              value={sliderNumeric}
              onChange={(event) => slider.onSliderChange(Number(event.target.value))}
              aria-label={`${label} slider`}
              className="fintech-slider absolute inset-0 h-full w-full"
            />
          </div>
          <div className="mt-0.5 flex items-center justify-between text-[11px] font-medium text-slate-400 font-mono tabular-nums">
            <span>{slider.minLabel}</span>
            <span>{slider.maxLabel}</span>
          </div>
        </div>
      ) : null}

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
