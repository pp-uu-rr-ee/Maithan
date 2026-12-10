// Temporary wordmark. Replace with the original SVG logo when the owner sends it.
export function Logo() {
  return (
    <span className="inline-flex flex-col items-center leading-none text-gold">
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <circle cx="16" cy="13" r="8" />
        <path d="M11 13a5 5 0 0 1 10 0M13 21c0 3 1 5 3 7" strokeLinecap="round" />
      </svg>
      <span className="mt-1 text-[17px] font-semibold tracking-[0.16em]">MAITHAN</span>
    </span>
  );
}
