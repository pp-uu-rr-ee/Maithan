import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import { ArrowIcon } from "./icons";

const keys = ["traditional", "royal", "aroma", "herbal", "pregnancy", "couples"] as const;

export function Services() {
  const t = useTranslations("services");
  const c = useTranslations("common");
  const locale = useLocale();

  return (
    <section id="services" className="bg-shell py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="kicker">02 · {t("label")}</p>
            <h2 className="h2 mt-6 max-w-[640px] text-ink">{t("title")}</h2>
          </div>
          <a href={bookingUrl(locale)} className="btn btn-outline">
            {c("book")} <ArrowIcon width={16} height={16} />
          </a>
        </div>

        <ol className="mt-14 border-t border-ink">
          {keys.map((k, i) => (
            <li key={k} className="border-b border-rule">
              <div className="grid gap-x-8 gap-y-2 py-8 md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1.1fr)_7.5rem] md:items-baseline">
                <span className="text-[13px] font-semibold tabular-nums text-accent-ink">0{i + 1}</span>
                <h3 className="display text-[30px] text-ink md:text-[34px]">{t(`items.${k}.name`)}</h3>
                <p className="max-w-[460px] text-[15px] leading-relaxed text-ink-soft">{t(`items.${k}.text`)}</p>
                <p className="whitespace-nowrap text-[14px] font-semibold tabular-nums text-ink md:text-right">
                  {t(`items.${k}.lengths`).toLowerCase()}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
