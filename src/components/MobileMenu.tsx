"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navLinks } from "@/lib/nav";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { useActiveSection } from "./useActiveSection";
import { ArrowIcon, CloseIcon, MenuIcon, PhoneIcon } from "./icons";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  const c = useTranslations("common");
  const active = useActiveSection();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !dialogRef.current) return;
      // Keep keyboard focus inside the menu while it is open.
      const items = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Close if the screen becomes wide enough for the normal top bar.
    const mq = window.matchMedia("(min-width: 768px)");
    const onWide = () => mq.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={t("menu")}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream active:bg-white/5"
      >
        <MenuIcon />
      </button>

      {open &&
        createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("menu")}
            className="menu-in fixed inset-0 z-[60] flex flex-col bg-night md:hidden"
          >
            {/* Same height and positions as the top bar, so nothing jumps when the menu opens */}
            <div className="flex h-[70px] shrink-0 items-center justify-between border-b border-white/[0.06] px-5">
              <Link href="/" aria-label={t("home")} onClick={() => setOpen(false)}>
                <Logo />
              </Link>
              <button
                ref={closeRef}
                type="button"
                aria-label={t("close")}
                onClick={close}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream active:bg-white/5"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <nav aria-label={t("main")} className="mt-4">
                <ul>
                  {navLinks.map((l) => {
                    const on = active === l.id;
                    return (
                      <li key={l.key} className="border-b border-white/[0.08]">
                        <Link
                          href={`/#${l.id}`}
                          aria-current={on ? "location" : undefined}
                          onClick={() => setOpen(false)}
                          className={`flex min-h-[64px] items-center justify-between font-serif text-[24px] ${
                            on ? "text-gold-light" : "text-cream"
                          }`}
                        >
                          {t(l.key)}
                          <ArrowIcon className={on ? "text-gold" : "text-warm"} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <p className="eyebrow mt-8">{t("language")}</p>
              <LanguageSwitch variant="menu" className="mt-3" />

              <div className="mt-auto grid gap-3 pt-8">
                <Link href="/book" onClick={() => setOpen(false)} className="btn btn-gold w-full">
                  {c("book")} <ArrowIcon />
                </Link>
                <a href={`tel:${c("phoneHref")}`} className="btn btn-call w-full">
                  <PhoneIcon width={16} height={16} />
                  {c("phone")}
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
