import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navLinks } from "@/lib/nav";

export function Footer() {
  const c = useTranslations("common");
  const f = useTranslations("footer");
  const n = useTranslations("nav");

  return (
    <footer className="on-dark border-t border-night-line bg-night text-cream">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
            {navLinks.map((l) => (
              <li key={l.key}>
                <Link href={`/#${l.id}`} className="inline-flex min-h-[44px] items-center hover:text-gold">
                  {n(l.key)}
                </Link>
              </li>
            ))}
          </ul>
          <p className="flex flex-col gap-1 text-[15px] text-muted md:text-right">
            <span>{c("address")}</span>
            <a href={`tel:${c("phoneHref")}`} className="text-cream hover:text-gold">{c("phone")}</a>
            <a href={`mailto:${c("email")}`} className="text-cream hover:text-gold">{c("email")}</a>
          </p>
        </div>

        <p aria-hidden className="display mt-14 select-none text-[22vw] leading-[0.8] text-night-2 lg:text-[260px]">
          maithan
        </p>
        <p className="border-t border-night-line py-6 text-[13px] text-muted">
          © {new Date().getFullYear()} MAITHAN. {f("rights")}
        </p>
      </div>
    </footer>
  );
}
