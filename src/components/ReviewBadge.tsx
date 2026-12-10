import { getLocale, getTranslations } from "next-intl/server";
import { averageScore, getPublishedReviews } from "@/lib/reviews";
import { StarIcon } from "./icons";

// Shown only when there are at least three published reviews.
export async function ReviewBadge() {
  const reviews = await getPublishedReviews();
  if (reviews.length < 3) return null;
  const locale = await getLocale();
  const t = await getTranslations("reviews");
  const score = averageScore(reviews);
  const rounded = Math.round(Number(score));

  return (
    <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-[13px]">
      <span aria-hidden className="flex text-gold">
        {Array.from({ length: 5 }, (_, i) => (
          <StarIcon key={i} className={i < rounded ? "" : "opacity-30"} />
        ))}
      </span>
      <strong>{Number(score).toLocaleString(locale, { minimumFractionDigits: 1 })}</strong>
      <span className="text-warm">· {reviews.length} {t("countLabel")}</span>
    </p>
  );
}
