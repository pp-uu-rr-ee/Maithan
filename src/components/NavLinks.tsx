"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navLinks } from "@/lib/nav";
import { useActiveSection } from "./useActiveSection";

export function NavLinks() {
  const t = useTranslations("nav");
  const active = useActiveSection();

  return (
    <nav aria-label={t("main")} className="hidden lg:block">
      <ul className="flex items-center gap-5 xl:gap-7">
        {navLinks.map((l) => {
          const on = active === l.id;
          return (
            <li key={l.key}>
              <Link
                href={`/#${l.id}`}
                aria-current={on ? "location" : undefined}
                className={`group relative flex min-h-[44px] items-center text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  on ? "text-gold" : "text-cream hover:text-gold"
                }`}
              >
                {t(l.key)}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-2 h-px origin-left bg-current transition-transform duration-300 ${
                    on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
