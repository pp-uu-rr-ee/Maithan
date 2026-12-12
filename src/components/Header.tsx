import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import { Link } from "@/i18n/navigation";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { ArrowIcon } from "./icons";

export function Header() {
  const t = useTranslations("nav");
  const c = useTranslations("common");
  const locale = useLocale();

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 border-b border-night-line bg-night/95 backdrop-blur-md">
      {/* Three columns on desktop: equal side columns keep the links in the true centre of the page. */}
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-5 md:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4 xl:gap-6">
        <Link href="/" aria-label={t("home")} className="justify-self-start text-cream">
          <Logo />
        </Link>

        <NavLinks />

        <div className="flex items-center justify-self-end gap-2 lg:gap-4 xl:gap-6">
          <LanguageSwitch className="hidden lg:flex" />
          <a href={bookingUrl(locale)} className="btn btn-primary hidden !min-h-[44px] sm:inline-flex lg:!px-4 xl:!px-[1.4rem]">
            {c("book")} <ArrowIcon width={16} height={16} className="lg:hidden xl:block" />
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
