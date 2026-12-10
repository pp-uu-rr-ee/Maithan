import Image from "next/image";
import { useTranslations } from "next-intl";
import { photos } from "@/lib/photos";

const keys = ["therapists", "parking", "booking", "gifts"] as const;

export function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="bg-night py-20 md:py-28">
      <div className="mx-auto grid max-w-[1020px] items-center gap-12 px-5 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow">{t("label")}</p>
          <h2 className="h-section mt-3">{t("title")}</h2>
          <p className="mt-6 text-[15px] leading-relaxed text-warm">{t("text")}</p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {keys.map((k) => (
              <div key={k}>
                <dt className="font-serif text-[16px] text-gold-light">{t(`points.${k}.title`)}</dt>
                <dd className="mt-1 text-[13px] text-warm">{t(`points.${k}.text`)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative aspect-[5/6] overflow-hidden rounded-[20px] border border-white/10 bg-gradient-to-b from-soft to-deep max-md:order-last">
          {photos.about && (
            <Image src={photos.about} alt={t("photoAlt")} fill sizes="(min-width: 768px) 420px, 100vw" className="object-cover object-[center_70%]" />
          )}
        </div>
      </div>
    </section>
  );
}
