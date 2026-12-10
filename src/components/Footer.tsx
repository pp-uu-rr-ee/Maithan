import { useTranslations } from "next-intl";

export function Footer() {
  const c = useTranslations("common");
  const f = useTranslations("footer");

  return (
    <footer className="border-t border-white/10 bg-night py-10 text-[13px] text-warm">
      <div className="mx-auto flex max-w-[1020px] flex-col gap-3 px-5 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} MAITHAN · {c("address")}
        </p>
        <p>
          <a href={`tel:${c("phoneHref")}`} className="hover:text-cream">{c("phone")}</a> ·{" "}
          <a href={`mailto:${c("email")}`} className="hover:text-cream">{c("email")}</a>
        </p>
        <p className="sr-only">{f("rights")}</p>
      </div>
    </footer>
  );
}
