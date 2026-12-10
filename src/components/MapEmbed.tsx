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
      <div className="relative h-[240px] bg-night md:h-[260px]">
        <iframe
          title={t("mapTitle")}
          src={mapsEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute left-3 top-3 inline-flex min-h-[36px] items-center rounded-full bg-black/85 px-3.5 text-[13px] font-medium text-gold-light"
        >
          {t("openInMaps")} ↗
        </a>
      </div>
    );
  }

  // Before the click: a calm placeholder, so no visitor data goes to Google (Q13).
  return (
    <div className="map-grid relative flex h-[240px] flex-col items-center justify-center gap-3 border-b border-white/[0.08] bg-night px-6 text-center md:h-[260px]">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-gold-light ring-8 ring-forest/30">
        <PinIcon width={22} height={22} />
      </span>
      <p className="max-w-[300px] text-[15px] text-cream">{c("address")}</p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => setLoaded(true)} className="btn btn-outline !min-h-[40px] text-[14px]">
          {t("showMap")}
        </button>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center px-3 text-[14px] text-gold-light underline-offset-4 hover:underline"
        >
          {t("directions")} ↗
        </a>
      </div>
      <p className="text-[12px] text-warm">{t("mapNote")}</p>
    </div>
  );
}
