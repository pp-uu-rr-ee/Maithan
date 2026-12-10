import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { averageScore, getPublishedReviews } from "@/lib/reviews";
import { StarIcon } from "./icons";

function Stars({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} / 5`} className="flex text-gold">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={i < n ? "" : "opacity-25"} />
      ))}
    </span>
  );
}

export async function Reviews() {
  const t = await getTranslations("reviews");
  const locale = await getLocale();
  const all = await getPublishedReviews();
  const enough = all.length >= 3;
  const latest = all.slice(0, 3);

  return (
    <section id="reviews" className="bg-night py-20 md:py-24">
      <div className="mx-auto max-w-[1020px] px-5">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{t("label")}</p>
            <h2 className="h-section mt-3">{t("title")}</h2>
          </div>
          {enough && (
            <Link href="/reviews" className="shrink-0 border-b border-gold-light pb-0.5 text-[14px] text-gold-light">
              {t("all")}
            </Link>
          )}
        </div>

        {enough ? (
          <>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[13px]">
              <Stars n={Math.round(Number(averageScore(all)))} />
              <strong>{Number(averageScore(all)).toLocaleString(locale, { minimumFractionDigits: 1 })}</strong>
              <span className="text-warm">· {all.length} {t("countLabel")}</span>
            </p>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {latest.map((r) => (
                <li key={r.id} className="rounded-[20px] border border-white/10 bg-soft p-6">
                  <Stars n={r.stars} />
                  {r.text && <p className="mt-4 line-clamp-5 text-[14px] text-cream/90">{r.text}</p>}
                  <p className="mt-5 text-[12px] text-warm">
                    <span className="font-medium text-gold-light">{r.displayName}</span> · {r.month}
                  </p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="mt-10 rounded-[20px] border border-white/10 bg-soft px-6 py-12 text-center">
            <p className="font-serif text-[20px] text-cream">{t("comingSoon")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
