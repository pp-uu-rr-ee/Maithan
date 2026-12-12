"use client";

import { useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const SCROLL_KEY = "maithan:lang-scroll";

type Props = { className?: string; variant?: "bar" | "menu" };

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
