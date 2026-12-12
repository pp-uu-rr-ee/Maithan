import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { photos } from "@/lib/photos";
import { ArrowIcon, PhoneIcon } from "./icons";
import { ReviewBadge } from "./ReviewBadge";

export function Hero() {
  const t = useTranslations("hero");
  const c = useTranslations("common");
  const k = useTranslations("contact");

  return (
    <section className="relative overflow-hidden pt-[72px]">
      <div className="mx-auto grid max-w-[1240px] items-end gap-10 px-5 pb-12 pt-10 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-16 lg:pt-16">
        <div className="lg:pb-6">
          <p className="kicker rise">{t("label")}</p>
          <h1 className="display rise rise-2 mt-6 text-[52px] text-ink sm:text-[72px] lg:text-[96px]">
            <span className="sr-only">{t("title")} — </span>
            {t("tagline")}
          </h1>
          <p className="rise rise-3 mt-7 max-w-[500px] text-[17px] leading-relaxed text-ink-soft md:text-[18px]">{t("text")}</p>

          <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/book" className="btn btn-primary !min-h-[52px] !px-7">
              {c("book")} <ArrowIcon width={18} height={18} />
            </Link>
            <a href={`tel:${c("phoneHref")}`} className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-ink underline decoration-rule underline-offset-[6px] hover:decoration-ink">
              <PhoneIcon width={16} height={16} />
              {c("phone")}
            </a>
          </div>
          <ReviewBadge />
        </div>

        <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
          <div className="arch relative aspect-[4/5] bg-shell">
            {photos.hero && (
              <Image src={photos.hero} alt={t("photoAlt")} fill priority sizes="(min-width: 1024px) 480px, 90vw" className="object-cover object-[72%_center]" />
            )}
          </div>
          {/* Hours stamp overlapping the photo */}
          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-ink px-5 py-4 text-sand shadow-[0_20px_40px_-20px_rgba(15,35,26,0.6)] sm:-left-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">{k("hours")}</p>
            <p className="mt-1 text-[15px]">
              {k("tueSun")} · <span className="tabular-nums">{k("open")}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Facts strip */}
      <div className="border-y border-rule">
        <dl className="mx-auto grid max-w-[1240px] divide-rule px-5 sm:grid-cols-3 sm:divide-x md:px-8">
          {[
            [k("address"), c("address")],
            [k("phone"), c("phone")],
            [k("email"), c("email")],
          ].map(([label, value]) => (
            <div key={label} className="py-5 sm:px-6 sm:first:pl-0">
              <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-soft">{label}</dt>
              <dd className="mt-1 text-[15px] text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
