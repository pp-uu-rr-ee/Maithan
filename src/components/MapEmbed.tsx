"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { mapsEmbedUrl, mapsUrl } from "@/lib/place";
import { PinIcon } from "./icons";

export function MapEmbed() {
  const t = useTranslations("contact");
  const c = useTranslations("common");
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className="relative min-h-[360px] flex-1 bg-night-2">
        <iframe title={t("mapTitle")} src={mapsEmbedUrl} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute left-3 top-3 inline-flex min-h-[44px] items-center rounded-[3px] bg-night px-4 text-[12px] font-bold uppercase tracking-[0.14em] text-cream shadow"
        >
          {t("openInMaps")} ↗
        </a>
      </div>
    );
  }

  // Before the click: a placeholder, so no visitor data goes to Google (Q13).
  return (
    <div className="on-dark dots flex min-h-[360px] flex-1 flex-col items-center justify-center gap-4 bg-night-2 px-6 py-8 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-night">
        <PinIcon width={22} height={22} />
      </span>
      <p className="max-w-[300px] text-[15px] text-cream">{c("address")}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => setLoaded(true)} className="btn btn-light !min-h-[44px]">
          {t("showMap")}
        </button>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-[44px]">
          {t("directions")} ↗
        </a>
      </div>
      <p className="text-[13px] text-muted">{t("mapNote")}</p>
    </div>
  );
}
