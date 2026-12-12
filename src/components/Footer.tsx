import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navLinks } from "@/lib/nav";
import { Logo } from "./Logo";
import { Ornament } from "./Ornament";

export function Footer() {
  const c = useTranslations("common");
  const f = useTranslations("footer");
  const n = useTranslations("nav");

  return (
    <footer className="on-dark lattice border-t border-night-line bg-night text-cream">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center px-5 pt-16 text-center md:px-8">
        <Link href="/" aria-label={n("home")}>
          <Logo className="!h-[72px]" />
        </Link>
        <Ornament className="mt-8 justify-center" />

        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-1">
          {navLinks.map((l) => (
            <li key={l.key}>
              <Link href={`/#${l.id}`} className="inline-flex min-h-[44px] items-center text-[13px] font-semibold uppercase tracking-[0.16em] hover:text-gold">
                {n(l.key)}
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 flex flex-col gap-1 text-[15px] text-muted sm:flex-row sm:gap-3">
          <span>{c("address")}</span>
          <span aria-hidden className="hidden text-gold sm:inline">·</span>
          <a href={`tel:${c("phoneHref")}`} className="inline-flex min-h-[44px] items-center justify-center text-cream hover:text-gold sm:min-h-0">{c("phone")}</a>
          <span aria-hidden className="hidden text-gold sm:inline">·</span>
          <a href={`mailto:${c("email")}`} className="inline-flex min-h-[44px] items-center justify-center text-cream hover:text-gold sm:min-h-0">{c("email")}</a>
        </p>

        <p className="mt-12 w-full border-t border-night-line py-6 text-[13px] text-muted">
          © {new Date().getFullYear()} MAITHAN. {f("rights")}
        </p>
      </div>
    </footer>
  );
}
