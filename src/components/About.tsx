import { useTranslations } from "next-intl";
import { photos } from "@/lib/photos";
import { CalendarIcon, GiftIcon, ParkingIcon, PersonIcon } from "./icons";
import { SectionHead } from "./SectionHead";
import { TempleFrame } from "./TempleFrame";

const points = [
  ["therapists", PersonIcon],
  ["parking", ParkingIcon],
  ["booking", CalendarIcon],
  ["gifts", GiftIcon],
] as const;

export function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <TempleFrame
          src={photos.about}
          alt={t("photoAlt")}
          sizes="(min-width: 1024px) 440px, 80vw"
          position="center 65%"
          className="mx-auto aspect-[5/7] w-full max-w-[360px] lg:max-w-[440px]"
        />

        <div>
          <SectionHead label={t("label")} title={t("title")} />
          <p className="mt-8 max-w-[560px] text-[18px] leading-[1.75] text-ink-soft">{t("text")}</p>

          <dl className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {points.map(([k, Icon]) => (
              <div key={k} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-ink/40 text-gold-ink">
                  <Icon width={22} height={22} />
                </span>
                <div>
                  <dt className="display text-[26px] leading-tight text-ink">{t(`points.${k}.title`)}</dt>
                  <dd className="mt-0.5 text-[15px] text-ink-soft">{t(`points.${k}.text`)}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
