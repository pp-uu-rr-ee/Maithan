import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowIcon, ServiceIcons } from "./icons";

const keys = ["traditional", "royal", "aroma", "herbal", "pregnancy", "couples"] as const;

export function Services() {
  const t = useTranslations("services");
  const c = useTranslations("common");

  return (
    <section id="services" className="bg-forest py-20 md:py-24">
      <div className="mx-auto max-w-[1020px] px-5">
        <p className="eyebrow">{t("label")}</p>
        <h2 className="h-section mt-3">{t("title")}</h2>

        <ul className="mt-14 grid md:grid-cols-3">
          {keys.map((k, i) => {
            const Icon = ServiceIcons[k];
            return (
              <li
                key={k}
                className={`border-line px-6 py-8 max-md:border-b md:py-9 md:[&:nth-child(n+4)]:border-t ${
                  i % 3 !== 0 ? "md:border-l" : ""
                }`}
              >
                <span className="text-gold-light"><Icon /></span>
                <h3 className="mt-5 font-serif text-[18px] text-cream">{t(`items.${k}.name`)}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-cream/80">{t(`items.${k}.text`)}</p>
                <p className="mt-4 text-[12px] tracking-[0.12em] text-gold-light">{t(`items.${k}.lengths`)}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex justify-center">
          <Link href="/book" className="btn btn-outline">
            {c("book")} <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
