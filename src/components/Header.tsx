import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { PhoneIcon } from "./icons";

export function Header() {
  const t = useTranslations("nav");
  const c = useTranslations("common");

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-night/90 backdrop-blur-md">
      {/* Three columns: the links stay in the true centre whatever the side widths are. */}
      <div className="mx-auto grid h-[70px] max-w-[1020px] grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label={t("home")} className="justify-self-start">
          <Logo />
        </Link>

        <NavLinks />

        <div className="flex items-center justify-self-end">
          <LanguageSwitch className="hidden md:flex" />
          <span aria-hidden className="mx-3 hidden h-5 w-px bg-white/15 md:block" />
          <a href={`tel:${c("phoneHref")}`} className="btn btn-call hidden !min-h-[38px] !px-4 text-[14px] md:inline-flex">
            <PhoneIcon width={15} height={15} />
            {t("call")}
          </a>

          {/* Phone: call and menu as two matching round buttons */}
          <div className="flex items-center gap-2 md:hidden">
            <a href={`tel:${c("phoneHref")}`} aria-label={`${t("call")} ${c("phone")}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-cream active:bg-line">
              <PhoneIcon width={18} height={18} />
            </a>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
