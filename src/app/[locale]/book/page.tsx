import { redirect } from "next/navigation";
import { bookingUrl } from "@/lib/booking";

// Booking happens on the studio's Bookio page. This route stays so old /book links keep working.
export default async function BookPage({ params }: PageProps<"/[locale]/book">) {
  const { locale } = await params;
  redirect(bookingUrl(locale));
}
