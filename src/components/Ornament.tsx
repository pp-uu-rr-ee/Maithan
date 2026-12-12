// Thin gold rule with a small lotus in the middle. Purely decorative.
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`flex items-center gap-3 text-gold-ink [.on-dark_&]:text-gold ${className}`}>
      <span className="h-px w-12 bg-current opacity-60" />
      <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="1.1">
        <path d="M11 1c2.2 2.4 2.2 6.6 0 11-2.2-4.4-2.2-8.6 0-11Z" />
        <path d="M11 12c-1.6-3-4.6-4.6-8-4.4 1 3 4 4.6 8 4.4Zm0 0c1.6-3 4.6-4.6 8-4.4-1 3-4 4.6-8 4.4Z" />
      </svg>
      <span className="h-px w-12 bg-current opacity-60" />
    </span>
  );
}
