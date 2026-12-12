// Bookings are handled by the studio's existing Bookio page.
// Bookio understands sk, en and de, so the widget opens in the visitor's language.
const bookioWidget = "https://services.bookio.com/maithan/widget";

export function bookingUrl(locale: string) {
  return `${bookioWidget}?lang=${encodeURIComponent(locale)}`;
}
