"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AlertIcon } from "./icons";

type Status = "idle" | "sending" | "sent" | "error";
const fields = ["name", "contact", "message"] as const;
type Field = (typeof fields)[number];

export function ContactForm() {
  const t = useTranslations("contact.form");
  const s = useTranslations("contact");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const missing: Partial<Record<Field, boolean>> = {};
    for (const f of fields) if (!values[f]?.trim()) missing[f] = true;
    setErrors(missing);
    const first = fields.find((f) => missing[f]);
    if (first) {
      form.querySelector<HTMLElement>(`#cf-${first}`)?.focus();
      return;
    }
    if (values.website) return; // hidden trap for robots

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const clearError = (f: Field) => errors[f] && setErrors((e) => ({ ...e, [f]: false }));

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center px-6 py-12 text-center md:px-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-gold-light">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="mt-4 font-serif text-[20px] text-cream">{t("success")}</p>
        <p className="mt-1 text-[15px] text-warm">{t("successText")}</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-[14px] text-gold-light underline underline-offset-4">
          {t("sendAnother")}
        </button>
      </div>
    );
  }

  const input = (bad?: boolean) =>
    `mt-2 w-full rounded-xl border bg-night px-4 py-3 text-[16px] text-cream placeholder:text-warm/60 transition-colors focus:border-gold focus:outline-none ${
      bad ? "border-error/70" : "border-white/15 hover:border-white/25"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate className="relative px-6 py-7 md:px-8 md:py-8">
      <h3 className="font-serif text-[22px] text-cream">{s("formTitle")}</h3>
      <p className="mt-1 text-[15px] text-warm">{s("formIntro")}</p>

      <div className="mt-6 grid gap-5">
        {fields.map((f) => {
          const id = `cf-${f}`;
          const err = errors[f];
          const common = {
            id,
            name: f,
            "aria-invalid": !!err,
            "aria-describedby": err ? `${id}-err` : undefined,
            onInput: () => clearError(f),
          };
          return (
            <div key={f}>
              <label htmlFor={id} className="text-[12px] font-medium uppercase tracking-[0.12em] text-warm">
                {t(f)}
              </label>
              {f === "message" ? (
                <textarea {...common} rows={4} placeholder={t("messagePlaceholder")} className={`${input(err)} resize-y`} />
              ) : (
                <input
                  {...common}
                  type="text"
                  autoComplete={f === "name" ? "name" : "email"}
                  placeholder={t(`${f}Placeholder`)}
                  className={input(err)}
                />
              )}
              {err && (
                <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-error">
                  <AlertIcon /> {t("required")}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div aria-hidden className="absolute -left-[9999px]">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 flex items-start gap-2 rounded-xl border border-error/30 bg-error/[0.06] px-4 py-3 text-[14px] text-error">
          <AlertIcon className="mt-0.5 shrink-0" />
          <span>
            {t.rich("error", {
              phone: (chunks) => (
                <a href="tel:+421951929309" className="whitespace-nowrap font-medium underline underline-offset-2">
                  {chunks}
                </a>
              ),
            })}
          </span>
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-warm sm:max-w-[260px]">{t("privacy")}</p>
        <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn btn-gold w-full shrink-0 whitespace-nowrap disabled:opacity-60 sm:w-auto">
          {status === "sending" ? t("sending") : t("send")}
        </button>
      </div>
    </form>
  );
}
