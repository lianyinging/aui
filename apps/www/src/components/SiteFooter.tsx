"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./Footer";

/** Site-wide footer; omitted on /components so docs layout can embed it. */
export function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/components" || pathname.startsWith("/components/")) {
    return null;
  }
  return <Footer />;
}
