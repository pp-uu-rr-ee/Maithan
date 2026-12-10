"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

type Props = { className?: string; variant?: "bar" | "menu" };

export function LanguageSwitch({ className = "", variant = "bar" }: Props) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const change = (l: string) => {
    const hash = window.location.hash;
    router.replace(`${pathname}${hash}`, { locale: l });
  };

  if (variant === "menu") {
    return (
      <div role="group" aria-label={t("language")} className={`grid grid-cols-3 rounded-full border border-white/15 p-1 ${className}`}>
        {routing.locales.map((l) => (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={l === locale}
            onClick={() => change(l)}
            className={`min-h-[44px] rounded-full text-[14px] font-medium uppercase tracking-wider transition-colors ${
              l === locale ? "bg-forest text-gold-light" : "text-warm active:bg-white/5"
            }`}
          >
            {l}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div role="group" aria-label={t("language")} className={`items-center ${className}`}>
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === locale}
          onClick={() => change(l)}
          className={`min-h-[44px] min-w-[34px] px-1.5 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors ${
            l === locale ? "text-gold-light" : "text-warm hover:text-cream"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
