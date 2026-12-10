import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["sk", "en", "de"],
  defaultLocale: "sk",
  // New visitors always start in Slovak (Q4). A language chosen with the switch is remembered.
  localeDetection: false,
});
