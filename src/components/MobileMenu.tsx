"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import { Link } from "@/i18n/navigation";
import { navLinks } from "@/lib/nav";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { useActiveSection } from "./useActiveSection";
import { ArrowIcon, CloseIcon, MailIcon, MenuIcon, PhoneIcon } from "./icons";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  const c = useTranslations("common");
  const locale = useLocale();
  const active = useActiveSection();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);

  const close = useCallback(() => {
    returnFocus.current = true;
    setOpen(false);
  }, []);

  // Focus the Menu button again once the menu is gone (the header, and this button, are hidden while it is open).
  useEffect(() => {
    if (open || !returnFocus.current) return;
    returnFocus.current = false;
    triggerRef.current?.focus();
  }, [open]);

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
    const mq = window.matchMedia("(min-width: 1024px)");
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
        className="flex min-h-[44px] items-center gap-2 rounded-[3px] border border-gold px-4 text-[12px] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-gold hover:text-night lg:hidden"
      >
        <MenuIcon width={18} height={18} />
        {t("menu")}
      </button>

      {open &&
        createPortal(
          <div
            ref={dialogRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t("menu")}
            className="on-dark fixed inset-0 z-[60] flex flex-col text-cream lg:hidden"
          >
            {/* Top bar has no background of its own: the header shows through it (its contents are hidden in globals.css),
                so the bar looks exactly the same before and after opening. Only the panel below drops down. */}
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-transparent px-5 md:px-8">
              <Link href="/" aria-label={t("home")} onClick={() => setOpen(false)} className="text-cream">
                <Logo />
              </Link>
              <button
                ref={closeRef}
                type="button"
                aria-label={t("close")}
                onClick={close}
                className="flex min-h-[44px] items-center gap-2 rounded-[3px] border border-gold px-4 text-[12px] font-bold uppercase tracking-[0.14em] text-cream"
              >
                <CloseIcon width={18} height={18} />
                {t("close")}
              </button>
            </div>

            <div className="menu-drop flex flex-1 flex-col overflow-y-auto bg-night/95 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] backdrop-blur-md md:px-8">
              <nav aria-label={t("main")}>
                <ol>
                  {navLinks.map((l, i) => {
                    const on = active === l.id;
                    return (
                      <li key={l.key} className="menu-item border-b border-night-line" style={{ "--i": i } as React.CSSProperties}>
                        <Link
                          href={`/#${l.id}`}
                          aria-current={on ? "location" : undefined}
                          onClick={() => setOpen(false)}
                          className={`flex items-baseline gap-3 py-5 ${on ? "text-gold" : "text-cream"}`}
                        >
                          <span className="w-6 shrink-0 text-[13px] font-semibold tabular-nums text-gold">0{i + 1}</span>
                          <span className="display text-[40px] leading-none">{t(l.key)}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="menu-item mt-8" style={{ "--i": navLinks.length } as React.CSSProperties}>
                <LanguageSwitch variant="menu" />
              </div>

              <div className="menu-item mt-auto grid gap-3 pt-8" style={{ "--i": navLinks.length + 1 } as React.CSSProperties}>
                <a href={bookingUrl(locale)} onClick={() => setOpen(false)} className="btn btn-primary w-full !min-h-[52px]">
                  {c("book")} <ArrowIcon width={18} height={18} />
                </a>
                <a href={`tel:${c("phoneHref")}`} className="btn btn-outline w-full !min-h-[52px]">
                  <PhoneIcon width={16} height={16} />
                  {c("phone")}
                </a>
                <a href={`mailto:${c("email")}`} className="btn btn-outline w-full !min-h-[52px] !normal-case !tracking-[0.04em]">
                  <MailIcon width={16} height={16} />
                  {c("email")}
                </a>
              </div>

            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
