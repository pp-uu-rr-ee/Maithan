import { getTranslations } from "next-intl/server";
import { mapsUrl } from "@/lib/place";

// Reviews live on Google. For now we only link there; we never type a score ourselves.
// Later: rating, count and up to five reviews from the Places API (see docs/HANDOFF.md 4.2).
export async function Reviews() {
  const t = await getTranslations("reviews");

  return (
    <section id="reviews" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <p className="kicker">03 · {t("label")}</p>
        <h2 className="h2 mt-6 text-ink">{t("title")}</h2>

        <figure className="mt-12 grid items-center justify-items-center gap-6 rounded-3xl border border-rule bg-paper px-8 py-14 text-center md:py-20">
          <span aria-hidden className="display text-[96px] leading-[0.5] text-accent">“</span>
          <p className="display max-w-[620px] text-[28px] leading-tight text-ink md:text-[36px]">{t("text")}</p>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-[52px] !px-7">
            {t("cta")} ↗
          </a>
        </figure>
      </div>
    </section>
  );
}
