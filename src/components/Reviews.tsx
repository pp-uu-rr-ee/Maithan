import { getTranslations } from "next-intl/server";
import { mapsUrl } from "@/lib/place";
import { SectionHead } from "./SectionHead";

// Reviews live on Google. For now we only link there; we never type a score ourselves.
// Later: rating, count and up to five reviews from the Places API (see docs/HANDOFF.md 4.2).
export async function Reviews() {
  const t = await getTranslations("reviews");

  return (
    <section id="reviews" className="on-dark lattice bg-night py-24 text-cream md:py-32">
      <div className="mx-auto flex max-w-[860px] flex-col items-center px-5 text-center md:px-8">
        <SectionHead label={t("label")} title={t("title")} center />
        <p className="display mt-10 text-[28px] italic leading-snug text-cream md:text-[36px]">{t("text")}</p>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-12 !min-h-[54px] !px-8">
          {t("cta")} ↗
        </a>
      </div>
    </section>
  );
}
