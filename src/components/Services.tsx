import { useLocale, useTranslations } from "next-intl";
import { bookingUrl } from "@/lib/booking";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { Crown, Drop, HandHeart, PersonSimpleTaiChi, TreePalm, Users } from "@phosphor-icons/react/dist/ssr";
import { ArrowIcon } from "./icons";
import { SectionHead } from "./SectionHead";

const keys = ["traditional", "royal", "aroma", "coco", "pregnancy", "couples"] as const;

// Phosphor icons (MIT), light weight: one family, thin lines that match the gold ornaments.
const icons: Record<(typeof keys)[number], PhosphorIcon> = {
  traditional: PersonSimpleTaiChi, // stretching, the heart of Thai massage
  royal: Crown,
  aroma: Drop, // scented oil
  coco: TreePalm, // warm coconut oil ("Hot Coco" in the shop's price list)
  pregnancy: HandHeart, // gentle care
  couples: Users,
};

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
            const Icon = icons[k];
            return (
              <li key={k} className="group relative flex min-w-0 flex-col border border-rule bg-paper px-7 pb-7 pt-9 text-center transition-shadow hover:shadow-[0_24px_48px_-28px_rgba(13,42,34,0.45)]">
                {/* gold line across the top of each card */}
                <span aria-hidden className="absolute inset-x-7 top-0 h-[2px] bg-gold" />
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-night text-gold ring-1 ring-gold/70 ring-offset-4 ring-offset-paper">
                  <Icon size={32} weight="light" aria-hidden />
                </span>
                <h3 className="display mt-6 hyphens-auto text-[30px] leading-tight text-ink [overflow-wrap:anywhere]">{t(`items.${k}.name`)}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{t(`items.${k}.text`)}</p>
                {/* length only where the shop has confirmed it */}
                {t.has(`items.${k}.lengths`) && (
                  <p className="mt-6 border-t border-rule pt-5 text-[12px] font-bold uppercase tracking-[0.2em] text-gold-ink tabular-nums">
                    {t(`items.${k}.lengths`)}
                  </p>
                )}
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
