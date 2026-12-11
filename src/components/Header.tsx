export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" fill="#0B1F3A" />
            <rect x="8" y="17" width="4" height="7" rx="1.5" fill="#60A5FA" />
            <rect x="14" y="12.5" width="4" height="11.5" rx="1.5" fill="#93C5FD" />
            <rect x="20" y="8" width="4" height="16" rx="1.5" fill="#FFFFFF" />
          </svg>
          <span className="text-lg font-bold tracking-tight text-[#0B1F3A]">
            FinCalc
          </span>
        </div>

        <p className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
          Loan EMI Calculator · INR (₹)
        </p>
      </div>
    </header>
  );
}
