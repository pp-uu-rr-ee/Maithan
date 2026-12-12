import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import { Link } from "@/i18n/navigation";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { MailIcon, PhoneIcon } from "./icons";

export function Header() {
  const t = useTranslations("nav");
  const c = useTranslations("common");
  const locale = useLocale();
  const icon =
    "flex h-11 w-11 items-center justify-center rounded-full text-cream transition-colors hover:bg-night-2 hover:text-gold";

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 border-b border-night-line bg-night/95 backdrop-blur-md before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-24 before:bg-night before:content-['']">
      {/* ::before reaches above the page top, so Safari's strip under its tab bar shows jade instead of content scrolling past */}
      {/* On desktop the links are placed at the true centre of the page, whatever the widths of the logo and the right side. */}
      <div className="relative mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" aria-label={t("home")} className="text-cream">
          <Logo />
        </Link>

        <NavLinks />

        <div className="flex items-center gap-2 lg:gap-3 xl:gap-6">
          {/* desktop: call and e-mail as quiet icons; phones use the ActionBar instead */}
          <div className="hidden items-center lg:flex">
            <a href={`tel:${c("phoneHref")}`} aria-label={`${c("call")} ${c("phone")}`} title={c("phone")} className={icon}>
              <PhoneIcon width={18} height={18} />
            </a>
            <a href={`mailto:${c("email")}`} aria-label={`${c("emailLabel")} ${c("email")}`} title={c("email")} className={icon}>
              <MailIcon width={18} height={18} />
            </a>
          </div>
          <LanguageSwitch variant="dropdown" className="hidden lg:block" />
          <a href={bookingUrl(locale)} className="btn btn-primary hidden !min-h-[44px] lg:inline-flex lg:!px-3 lg:!text-[12px] lg:!tracking-[0.08em] xl:!px-[1.4rem] xl:!text-[13px] xl:!tracking-[0.14em]">
            {c("bookShort")}
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
