import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { photos } from "@/lib/photos";
import { ArrowIcon, PhoneIcon } from "./icons";
import { ReviewBadge } from "./ReviewBadge";

export function Hero() {
  const t = useTranslations("hero");
  const c = useTranslations("common");

  return (
    <section className="relative flex min-h-[640px] items-end overflow-hidden bg-gradient-to-br from-deep via-soft to-night pt-[70px] md:min-h-[760px]">
      {photos.hero && (
        <Image src={photos.hero} alt={t("photoAlt")} fill priority sizes="100vw" className="object-cover" />
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-black/40" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1020px] px-5 pb-16 md:pb-24">
        <p className="eyebrow !text-gold-light text-balance">{t("label")}</p>
        <h1 className="mt-4 font-serif text-[40px] leading-none text-cream md:text-[56px]">{t("title")}</h1>
        <p className="mt-3 font-serif text-[22px] text-cream md:text-[26px]">{t("tagline")}</p>
        <p className="mt-5 max-w-[400px] text-[15px] text-cream/90">{t("text")}</p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href="/book" className="btn btn-outline">
            {c("book")} <ArrowIcon />
          </Link>
          <a href={`tel:${c("phoneHref")}`} className="flex items-center gap-3 text-[14px]">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20">
              <PhoneIcon width={16} height={16} />
            </span>
            <span className="leading-tight">
              {t("callLabel")}
              <br />
              <span className="font-medium">{c("phone")}</span>
            </span>
          </a>
        </div>

        <ReviewBadge />
      </div>
    </section>
  );
}
