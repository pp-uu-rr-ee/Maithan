"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const SCROLL_KEY = "maithan:lang-scroll";

type Props = { className?: string; variant?: "bar" | "menu" | "dropdown" };

// Each language in its own name, so a visitor can always find theirs.
const names: Record<string, string> = { sk: "Slovenčina", en: "English", de: "Deutsch" };

export function LanguageSwitch({ className = "", variant = "bar" }: Props) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  // Switching language should leave the visitor exactly where they were on the page:
  // remember the scroll position, navigate without Next's own scrolling, then put it back.
  const change = (l: string) => {
    if (l === locale) return;
    sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ y: window.scrollY, hash: window.location.hash }));
    router.replace(pathname, { locale: l, scroll: false });
  };

  useEffect(() => {
    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (!saved) return;
    sessionStorage.removeItem(SCROLL_KEY);
    const { y, hash } = JSON.parse(saved) as { y: number; hash: string };
    if (hash) history.replaceState(history.state, "", `${window.location.pathname}${hash}`);
    window.scrollTo({ top: y, behavior: "instant" });
  }, [locale]);
  const big = variant === "menu";

  if (variant === "dropdown") return <LanguageDropdown locale={locale} label={t("language")} onPick={change} className={className} />;

  return (
    <div role="group" aria-label={t("language")} className={`items-center ${big ? "flex gap-2" : "gap-0.5"} ${className}`}>
      {routing.locales.map((l) => {
        const on = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={on}
            onClick={() => change(l)}
            className={
              big
                ? `min-h-[48px] min-w-[64px] rounded-[3px] border text-[14px] tracking-[0.1em] font-semibold uppercase transition-colors ${
                    on ? "border-gold bg-gold text-night" : "border-night-line text-cream hover:border-gold"
                  }`
                : `min-h-[44px] min-w-[34px] text-[13px] font-semibold uppercase tracking-wider transition-colors ${
                    on ? "text-gold underline decoration-gold decoration-2 underline-offset-[6px]" : "text-muted hover:text-cream"
                  }`
            }
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

// Desktop header: one compact "EN ▾" button instead of three codes side by side.
function LanguageDropdown({ locale, label, onPick, className }: { locale: string; label: string; onPick: (l: string) => void; className: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={`relative ${className}`}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${label}: ${names[locale]}`}
        aria-expanded={open}
        aria-controls="lang-list"
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-[44px] items-center gap-1.5 px-2 text-[13px] font-semibold uppercase tracking-wider text-cream transition-colors hover:text-gold"
      >
        {locale}
        <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/* Always rendered so it can animate out; while closed it is hidden from clicks, focus and screen readers (see .dropdown in globals.css). */}
      <ul
        id="lang-list"
        data-open={open}
        className="dropdown absolute right-0 top-full z-10 mt-1 min-w-[170px] border border-night-line bg-night py-1 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]"
      >
        {routing.locales.map((l, i) => {
          const on = l === locale;
          return (
            <li key={l} style={{ "--i": i } as React.CSSProperties}>
              <button
                type="button"
                lang={l}
                aria-current={on ? "true" : undefined}
                onClick={() => {
                  setOpen(false);
                  onPick(l);
                }}
                className={`flex min-h-[44px] w-full items-center justify-between gap-4 px-4 text-left text-[14px] transition-colors hover:bg-night-2 ${on ? "text-gold" : "text-cream"}`}
              >
                {names[l]}
                <span className="text-[12px] font-semibold uppercase tracking-wider text-muted">{l}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
