"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navLinks } from "@/lib/nav";
import { useActiveSection } from "./useActiveSection";

export function NavLinks() {
  const t = useTranslations("nav");
  const active = useActiveSection();

  return (
    <nav aria-label={t("main")} className="hidden md:block">
      <ul className="flex items-center gap-1">
        {navLinks.map((l) => {
          const on = active === l.id;
          return (
            <li key={l.key}>
              <Link
                href={`/#${l.id}`}
                aria-current={on ? "location" : undefined}
                className={`group relative flex min-h-[44px] items-center px-3 text-[14px] transition-colors ${
                  on ? "text-gold-light" : "text-cream/85 hover:text-cream"
                }`}
              >
                {t(l.key)}
                <span
                  aria-hidden
                  className={`absolute inset-x-3 bottom-2 h-px origin-center bg-gold transition-transform duration-200 ${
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
