import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { mapsUrl } from "@/lib/place";
import { ContactForm } from "./ContactForm";
import { MapEmbed } from "./MapEmbed";
import { ArrowIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";

function Row({
  icon,
  label,
  href,
  external,
  children,
}: {
  icon: ReactNode;
  label: string;
  href?: string;
  external?: boolean;
  children: ReactNode;
}) {
  const body = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-gold-light transition-colors group-hover:border-gold/60">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-medium uppercase tracking-[0.12em] text-warm">{label}</span>
        <span className="mt-0.5 block text-[16px] text-cream">{children}</span>
      </span>
      {href && <ArrowIcon className="mt-3 shrink-0 text-warm transition-colors group-hover:text-gold-light" />}
    </>
  );

  return (
    <li className="border-b border-white/[0.08] last:border-b-0">
      {href ? (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group -mx-3 flex items-start gap-4 rounded-2xl px-3 py-4 transition-colors hover:bg-white/[0.03]"
        >
          {body}
        </a>
      ) : (
        <div className="flex items-start gap-4 py-4">{body}</div>
      )}
    </li>
  );
}

export function Contact() {
  const t = useTranslations("contact");
  const c = useTranslations("common");

  return (
    <section id="contact" className="bg-deep py-20 md:py-24">
      <div className="mx-auto max-w-[1020px] px-5">
        <p className="eyebrow">{t("label")}</p>
        <h2 className="h-section mt-3">{t("title")}</h2>

        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-[0.95fr_1.05fr] md:gap-14">
          <div>
            <p className="max-w-[420px] text-[16px] leading-relaxed text-warm">{t("intro")}</p>

            <ul className="mt-6">
              <Row icon={<PinIcon />} label={t("address")} href={mapsUrl} external>
                {c("address")}
                <span className="mt-1 block text-[14px] text-warm">{t("parking")}</span>
              </Row>
              <Row icon={<PhoneIcon />} label={t("phone")} href={`tel:${c("phoneHref")}`}>
                {c("phone")}
              </Row>
              <Row icon={<MailIcon />} label={t("email")} href={`mailto:${c("email")}`}>
                {c("email")}
              </Row>
              <Row icon={<ClockIcon />} label={t("hours")}>
                <span className="mt-1 grid max-w-[300px] grid-cols-[1fr_auto] gap-x-6 gap-y-1">
                  <span className="text-warm">{t("monday")}</span>
                  <span className="text-warm">{t("closed")}</span>
                  <span>{t("tueSun")}</span>
                  <span className="tabular-nums">{t("open")}</span>
                </span>
              </Row>
            </ul>

            <div className="mt-8 grid gap-3 sm:flex sm:items-center">
              <Link href="/book" className="btn btn-outline">
                {c("book")} <ArrowIcon />
              </Link>
              <a href={`tel:${c("phoneHref")}`} className="btn btn-call">
                <PhoneIcon width={16} height={16} />
                {c("phone")}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-white/10 bg-soft shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]">
            <MapEmbed />
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
