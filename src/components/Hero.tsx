import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import { photos } from "@/lib/photos";
import { ArrowIcon, ClockIcon, PhoneIcon } from "./icons";
import { Ornament } from "./Ornament";
import { TempleFrame } from "./TempleFrame";

export function Hero() {
  const t = useTranslations("hero");
  const c = useTranslations("common");
  const locale = useLocale();
  const k = useTranslations("contact");

  return (
    <section className="on-dark lattice relative overflow-hidden bg-night pt-[72px] text-cream">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-20 pt-12 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-28 lg:pt-20">
        <div className="text-center lg:text-left">
          <p className="kicker rise">{t("label")}</p>
          <h1 className="display rise rise-2 mt-6 text-[50px] text-cream sm:text-[68px] lg:text-[88px]">
            <span className="sr-only">{t("title")} — </span>
            {t("tagline")}
          </h1>
          <Ornament className="rise rise-2 mt-8 justify-center lg:justify-start" />
          <p className="rise rise-3 mx-auto mt-8 max-w-[500px] text-[17px] leading-relaxed text-muted md:text-[18px] lg:mx-0">{t("text")}</p>

          <div className="rise rise-3 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a href={bookingUrl(locale)} className="btn btn-primary !min-h-[54px] !px-8">
              {c("book")} <ArrowIcon width={18} height={18} />
            </a>
            <a href={`tel:${c("phoneHref")}`} className="btn btn-outline !min-h-[54px]">
              <PhoneIcon width={16} height={16} />
              <span className="tracking-[0.06em]">{c("phone")}</span>
            </a>
          </div>

          <p className="rise rise-3 mt-10 inline-flex items-center gap-2 text-[14px] text-muted">
            <ClockIcon width={16} height={16} className="text-gold" />
            {k("tueSun")} · <span className="tabular-nums text-cream">{k("open")}</span>
          </p>
        </div>

        <TempleFrame
          src={photos.hero}
          alt={t("photoAlt")}
          priority
          sizes="(min-width: 1024px) 460px, 80vw"
          position="72% center"
          className="mx-auto aspect-[5/7] w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[460px]"
        />
      </div>
    </section>
  );
}
