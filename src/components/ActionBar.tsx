import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import { MailIcon, PhoneIcon } from "./icons";

// Phones and tablets: call, e-mail and book stay one thumb away on every screen.
// It sits under the header (z-50) and the open menu (z-60); the menu has the same three actions.
export function ActionBar() {
  const c = useTranslations("common");
  const locale = useLocale();

  const item =
    "flex flex-col items-center justify-center gap-1 rounded-[3px] text-[11px] font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:text-gold active:bg-night-2";

  return (
    <>
      {/* keeps the end of the page clear of the bar */}
      <div aria-hidden className="h-[calc(64px+env(safe-area-inset-bottom))] lg:hidden" />
      <nav
        aria-label={c("quickContact")}
        className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-night-line bg-night/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid h-16 max-w-[640px] grid-cols-[1fr_1fr_1.6fr] gap-2 px-3 py-2">
          <a href={`tel:${c("phoneHref")}`} aria-label={`${c("call")} ${c("phone")}`} className={item}>
            <PhoneIcon width={20} height={20} className="text-gold" />
            {c("call")}
          </a>
          <a href={`mailto:${c("email")}`} aria-label={`${c("emailLabel")} ${c("email")}`} className={item}>
            <MailIcon width={20} height={20} className="text-gold" />
            {c("emailLabel")}
          </a>
          <a href={bookingUrl(locale)} className="btn btn-primary !min-h-0 h-full !px-3 !text-[12px]">
            {c("bookShort")}
          </a>
        </div>
      </nav>
    </>
  );
}
