import Image from "next/image";
import { useTranslations } from "next-intl";
import { photos } from "@/lib/photos";

const points = ["therapists", "parking", "booking", "gifts"] as const;

export function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="py-24 md:py-32">
      {/* Two halves of equal height on large screens: the photo stretches to match the text column. */}
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-stretch lg:gap-16">
        <div className="arch relative mx-auto aspect-[3/4] w-full max-w-[420px] bg-shell lg:mx-0 lg:aspect-auto lg:h-full lg:min-h-[520px] lg:max-w-none">
          {photos.about && (
            <Image src={photos.about} alt={t("photoAlt")} fill sizes="(min-width: 1024px) 600px, 90vw" className="object-cover object-[center_65%]" />
          )}
        </div>

        <div className="flex flex-col">
          <p className="kicker">01 · {t("label")}</p>
          <h2 className="h2 mt-6 text-ink">{t("title")}</h2>
          <p className="mt-8 max-w-[560px] text-[18px] lg:mb-12 leading-[1.75] text-ink-soft">{t("text")}</p>

          <dl className="mt-12 grid grid-cols-2 border-t border-rule lg:mt-auto">
            {points.map((k, i) => (
              <div key={k} className={`border-b border-rule py-6 ${i % 2 === 0 ? "pr-6" : "border-l border-rule pl-6"}`}>
                <dt className="display text-[26px] leading-tight text-ink">{t(`points.${k}.title`)}</dt>
                <dd className="mt-1 text-[15px] text-ink-soft">{t(`points.${k}.text`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
