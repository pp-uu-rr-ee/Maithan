import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import { mapsUrl } from "@/lib/place";
import { ContactForm } from "./ContactForm";
import { MapEmbed } from "./MapEmbed";
import { ArrowIcon } from "./icons";
import { SectionHead } from "./SectionHead";

export function Contact() {
  const t = useTranslations("contact");
  const c = useTranslations("common");
  const locale = useLocale();

  const link = "underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:decoration-gold-ink";
  const label = "text-[12px] font-bold uppercase tracking-[0.2em] text-gold-ink";

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHead label={t("label")} title={t("title")} />
          <p className="mt-8 max-w-[440px] text-[16px] leading-relaxed text-ink-soft">{t("intro")}</p>

          <dl className="mt-12 grid gap-8">
            <div>
              <dt className={label}>{t("address")}</dt>
              <dd className="display mt-2 text-[24px] leading-snug">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  {c("address")}
                </a>
              </dd>
              <dd className="mt-2 text-[14px] text-ink-soft">{t("parking")}</dd>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <dt className={label}>{t("phone")}</dt>
                <dd className="display mt-2 text-[24px]">
                  <a href={`tel:${c("phoneHref")}`} className={`${link} whitespace-nowrap`}>{c("phone")}</a>
                </dd>
              </div>
              <div>
                <dt className={label}>{t("email")}</dt>
                <dd className="display mt-2 text-[24px]">
                  <a href={`mailto:${c("email")}`} className={link}>{c("email")}</a>
                </dd>
              </div>
            </div>
            <div>
              <dt className={label}>{t("hours")}</dt>
              <dd className="mt-3 grid max-w-[360px] grid-cols-[1fr_auto] gap-x-6 gap-y-2 border-t border-rule pt-3 text-[15px]">
                <span className="text-ink-soft">{t("monday")}</span>
                <span>{t("closed")}</span>
                <span className="text-ink-soft">{t("tueSun")}</span>
                <span className="tabular-nums">{t("open")}</span>
              </dd>
            </div>
          </dl>

          <a href={bookingUrl(locale)} className="btn btn-primary mt-12 !min-h-[52px] !px-7">
            {c("book")} <ArrowIcon width={18} height={18} />
          </a>
        </div>

        <div className="overflow-hidden border border-rule bg-paper text-ink shadow-[0_30px_60px_-40px_rgba(13,42,34,0.5)] lg:col-span-7">
          <MapEmbed />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
