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
      <main className="flex min-h-screen flex-col items-center justify-center bg-deep px-5 text-center">
        <h1 className="font-serif text-[32px] text-cream">{t("title")}</h1>
        <p className="mt-4 max-w-md text-warm">{t("soon")}</p>
        <a href={`tel:${c("phoneHref")}`} className="btn btn-gold mt-6">{c("phone")}</a>
        <Link href="/" className="mt-4 text-[14px] text-gold-light underline">{t("back")}</Link>
      </main>
      <Footer />
    </>
  );
}
