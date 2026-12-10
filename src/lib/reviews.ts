export type Review = {
  id: string;
  stars: number;
  text: string | null;
  displayName: string;
  month: string;
};

// Reviews come from our own database later (Step 10). Until then there are none.
export async function getPublishedReviews(): Promise<Review[]> {
  return [];
}

export function averageScore(reviews: Review[]): string {
  const sum = reviews.reduce((s, r) => s + r.stars, 0);
  return (sum / reviews.length).toFixed(1);
}
