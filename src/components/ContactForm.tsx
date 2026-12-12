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
      <div role="status" className="flex flex-col items-center px-6 py-14 text-center md:px-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="display mt-5 text-[30px] text-ink">{t("success")}</p>
        <p className="mt-2 text-[16px] text-ink-soft">{t("successText")}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline mt-7">
          {t("sendAnother")}
        </button>
      </div>
    );
  }

  const input = (bad?: boolean) =>
    `mt-1 w-full border-0 border-b-2 bg-transparent px-0 py-3 text-[16px] text-ink placeholder:text-ink-soft/70 transition-colors focus:border-accent focus:outline-none focus-visible:outline-none ${
      bad ? "border-error" : "border-field hover:border-ink"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate className="relative px-6 py-8 md:px-10 md:py-10">
      <h3 className="display text-[34px] text-ink">{s("formTitle")}</h3>
      <p className="mt-2 text-[15px] text-ink-soft">{s("formIntro")}</p>

      <div className="mt-8 grid gap-7">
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
              <label htmlFor={id} className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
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
                <p id={`${id}-err`} className="mt-2 flex items-center gap-2 text-[14px] font-medium text-error">
                  <AlertIcon width={16} height={16} /> {t("required")}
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
        <p role="alert" className="mt-7 flex items-start gap-3 rounded-[3px] border border-error/40 bg-[#f8e7e3] px-4 py-4 text-[15px] text-error">
          <AlertIcon width={18} height={18} className="mt-0.5 shrink-0" />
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

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-snug text-ink-soft sm:max-w-[260px]">{t("privacy")}</p>
        <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn btn-primary w-full shrink-0 !min-h-[52px] !px-7 disabled:opacity-60 sm:w-auto">
          {status === "sending" ? t("sending") : t("send")}
        </button>
      </div>
    </form>
  );
}
