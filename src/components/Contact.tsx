import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import { mapsUrl } from "@/lib/place";
import { ContactForm } from "./ContactForm";
import { MapEmbed } from "./MapEmbed";
import { ArrowIcon } from "./icons";

export function Contact() {
  const t = useTranslations("contact");
  const c = useTranslations("common");
  const locale = useLocale();

  const link = "underline decoration-night-line decoration-1 underline-offset-[6px] transition-colors hover:decoration-gold";

  return (
    <section id="contact" className="on-dark bg-night py-24 text-cream md:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="kicker">04 · {t("label")}</p>
          <h2 className="h2 mt-6 text-cream">{t("title")}</h2>
          <p className="mt-6 max-w-[440px] text-[16px] leading-relaxed text-muted">{t("intro")}</p>

          <dl className="mt-12 grid gap-8">
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">{t("address")}</dt>
              <dd className="display mt-2 text-[24px] leading-snug">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  {c("address")}
                </a>
              </dd>
              <dd className="mt-2 text-[14px] text-muted">{t("parking")}</dd>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">{t("phone")}</dt>
                <dd className="display mt-2 text-[24px]">
                  <a href={`tel:${c("phoneHref")}`} className={`${link} whitespace-nowrap`}>{c("phone")}</a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">{t("email")}</dt>
                <dd className="display mt-2 text-[24px]">
                  <a href={`mailto:${c("email")}`} className={link}>{c("email")}</a>
                </dd>
              </div>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">{t("hours")}</dt>
              <dd className="mt-3 grid max-w-[360px] grid-cols-[1fr_auto] gap-x-6 gap-y-2 border-t border-night-line pt-3 text-[15px]">
                <span className="text-muted">{t("monday")}</span>
                <span>{t("closed")}</span>
                <span className="text-muted">{t("tueSun")}</span>
                <span className="tabular-nums">{t("open")}</span>
              </dd>
            </div>
          </dl>

          <a href={bookingUrl(locale)} className="btn btn-primary mt-12 !min-h-[52px] !px-7">
            {c("book")} <ArrowIcon width={18} height={18} />
          </a>
        </div>

        <div className="overflow-hidden rounded-3xl bg-paper text-ink lg:col-span-7">
          <MapEmbed />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
