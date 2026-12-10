import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-deep px-5 text-center">
      <p className="font-serif text-[26px] text-cream">{t("text")}</p>
      <Link href="/" className="btn btn-gold mt-6">{t("back")}</Link>
    </main>
  );
}
