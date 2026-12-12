import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import { ArrowIcon, ServiceIcons } from "./icons";
import { SectionHead } from "./SectionHead";

const keys = ["traditional", "royal", "aroma", "herbal", "pregnancy", "couples"] as const;

export function Services() {
  const t = useTranslations("services");
  const c = useTranslations("common");
  const locale = useLocale();

  return (
    <section id="services" className="bg-shell py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHead label={t("label")} title={t("title")} center />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {keys.map((k) => {
            const Icon = ServiceIcons[k];
            return (
              <li key={k} className="group relative flex flex-col border border-rule bg-paper px-7 pb-7 pt-9 text-center transition-shadow hover:shadow-[0_24px_48px_-28px_rgba(13,42,34,0.45)]">
                {/* gold line across the top of each card */}
                <span aria-hidden className="absolute inset-x-7 top-0 h-[2px] bg-gold" />
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-night text-gold">
                  <Icon width={26} height={26} />
                </span>
                <h3 className="display mt-6 text-[30px] leading-tight text-ink">{t(`items.${k}.name`)}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{t(`items.${k}.text`)}</p>
                <p className="mt-6 border-t border-rule pt-5 text-[12px] font-bold uppercase tracking-[0.2em] text-gold-ink tabular-nums">
                  {t(`items.${k}.lengths`)}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 flex justify-center">
          <a href={bookingUrl(locale)} className="btn btn-primary !min-h-[54px] !px-8">
            {c("book")} <ArrowIcon width={18} height={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
