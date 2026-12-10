"use client";

import { useEffect, useState } from "react";
import { usePathname } from "@/i18n/navigation";
import { navLinks } from "@/lib/nav";

// Returns the id of the home-page section currently under the top bar, or null.
export function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);

    const update = () => {
      const line = 90; // just below the 70px top bar
      let current: string | null = null;
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return pathname === "/" ? active : null;
}
