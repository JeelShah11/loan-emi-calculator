import { Landmark } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F3A] text-white"
            aria-hidden="true"
          >
            <Landmark className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="text-lg font-bold tracking-tight text-[#0B1F3A]">
            Loan EMI Calculator
          </span>
        </div>

        <p className="hidden text-xs font-medium text-slate-500 sm:block whitespace-nowrap shrink-0">
          Reducing-Balance Method · INR (₹)
        </p>
      </div>
    </header>
  );
}
