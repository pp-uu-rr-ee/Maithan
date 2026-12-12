import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { averageScore, getPublishedReviews } from "@/lib/reviews";
import { StarIcon } from "./icons";

function Stars({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} / 5`} className="flex text-accent">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} width={16} height={16} className={i < n ? "" : "opacity-25"} />
      ))}
    </span>
  );
}

export async function Reviews() {
  const t = await getTranslations("reviews");
  const locale = await getLocale();
  const all = await getPublishedReviews();
  const enough = all.length >= 3;
  const score = enough ? Number(averageScore(all)) : 0;

  return (
    <section id="reviews" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="kicker">03 · {t("label")}</p>
            <h2 className="h2 mt-6 text-ink">{t("title")}</h2>
          </div>
          {enough && (
            <Link href="/reviews" className="btn btn-outline">
              {t("all")}
            </Link>
          )}
        </div>

        {enough ? (
          <>
            <p className="mt-8 inline-flex items-center gap-3 text-[16px]">
              <Stars n={Math.round(score)} />
              <strong>{score.toLocaleString(locale, { minimumFractionDigits: 1 })}</strong>
              <span className="text-ink-soft">· {all.length} {t("countLabel")}</span>
            </p>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-rule bg-rule md:grid-cols-3">
              {all.slice(0, 3).map((r) => (
                <li key={r.id} className="bg-paper p-8">
                  <Stars n={r.stars} />
                  {r.text && <p className="display mt-5 line-clamp-6 text-[22px] leading-snug text-ink">“{r.text}”</p>}
                  <p className="mt-6 text-[14px] text-ink-soft">
                    <span className="font-semibold text-ink">{r.displayName}</span> · {r.month}
                  </p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <figure className="mt-12 grid items-center gap-6 rounded-3xl border border-rule bg-paper px-8 py-14 text-center md:py-20">
            <span aria-hidden className="display text-[96px] leading-[0.5] text-accent">“</span>
            <p className="display mx-auto max-w-[620px] text-[30px] italic leading-tight text-ink md:text-[40px]">{t("comingSoon")}</p>
          </figure>
        )}
      </div>
    </section>
  );
}
