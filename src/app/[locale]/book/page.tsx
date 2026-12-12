import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Link } from "@/i18n/navigation";

// Placeholder. The real booking steps (W4–W8) come in Step 8.
export default async function BookPage({ params }: PageProps<"/[locale]/book">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("book");
  const c = await getTranslations("common");

  return (
    <>
      <Header />
      <main id="main" className="flex min-h-screen flex-col items-center justify-center px-5 pt-[72px] text-center">
        <h1 className="h2 text-ink">{t("title")}</h1>
        <p className="mt-5 max-w-md text-[17px] text-ink-soft">{t("soon")}</p>
        <a href={`tel:${c("phoneHref")}`} className="btn btn-primary mt-8">{c("phone")}</a>
        <Link href="/" className="btn btn-outline mt-3">{t("back")}</Link>
      </main>
      <Footer />
    </>
  );
}
