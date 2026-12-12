import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="h2 text-ink">{t("text")}</p>
      <Link href="/" className="btn btn-primary mt-8">{t("back")}</Link>
    </main>
  );
}
