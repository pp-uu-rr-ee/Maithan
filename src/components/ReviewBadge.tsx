import { getLocale, getTranslations } from "next-intl/server";
import { averageScore, getPublishedReviews } from "@/lib/reviews";
import { StarIcon } from "./icons";

// Shown only when there are at least three published reviews.
export async function ReviewBadge() {
  const reviews = await getPublishedReviews();
  if (reviews.length < 3) return null;
  const locale = await getLocale();
  const t = await getTranslations("reviews");
  const score = Number(averageScore(reviews));

  return (
    <p className="mt-8 inline-flex items-center gap-2 text-[15px] text-ink">
      <span aria-hidden className="flex text-accent">
        {Array.from({ length: 5 }, (_, i) => (
          <StarIcon key={i} width={18} height={18} className={i < Math.round(score) ? "" : "opacity-30"} />
        ))}
      </span>
      <strong>{score.toLocaleString(locale, { minimumFractionDigits: 1 })}</strong>
      <span className="text-ink-soft">· {reviews.length} {t("countLabel")}</span>
    </p>
  );
}
