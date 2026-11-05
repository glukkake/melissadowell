"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Self-hosted Matomo tracker for melissadowell.com.
//
// Privacy posture (matches the "collect nothing by default" rule — this site is
// the one sanctioned exception): data goes ONLY to Melissa's own Matomo on her
// own server (no third-party company), cookies are disabled (no consent banner
// needed), and Matomo is configured server-side to anonymize IPs and honor Do
// Not Track. The script itself is loaded first-party from stats.glukkake.com.
//
// ── TWO VALUES TO CONFIRM after the stats.glukkake.com install ──────────────
//   MATOMO_URL     — the Matomo base URL (already known: the stats subdomain).
//   MATOMO_SITE_ID — the ID Matomo assigns melissadowell.com. On a fresh
//                    install where it's the first site this is "1"; confirm it
//                    in Matomo under Administration → Websites → Manage.
const MATOMO_URL = "https://stats.glukkake.com";
const MATOMO_SITE_ID = "1";

// Only ever send data from the real production site — never localhost, a Vercel
// preview deploy, or anywhere else — so development traffic can't pollute the
// stats (and nothing loads where there's no Matomo to talk to).
const TRACKED_HOST = "melissadowell.com";

declare global {
  interface Window {
    _paq?: unknown[];
  }
}

export function Analytics() {
  const pathname = usePathname();
  const started = useRef(false);

  useEffect(() => {
    if (window.location.hostname !== TRACKED_HOST) return;

    const _paq = (window._paq = window._paq || []);

    if (!started.current) {
      // First load: configure the tracker, record the landing view (its full
      // URL — including any ?mtm_campaign=… tag — is what powers per-application
      // attribution), then pull in matomo.js.
      started.current = true;
      _paq.push(["disableCookies"]);
      _paq.push(["enableLinkTracking"]);
      _paq.push(["setTrackerUrl", `${MATOMO_URL}/matomo.php`]);
      _paq.push(["setSiteId", MATOMO_SITE_ID]);
      _paq.push(["trackPageView"]);

      const script = document.createElement("script");
      script.async = true;
      script.src = `${MATOMO_URL}/matomo.js`;
      document.head.appendChild(script);
    } else {
      // Later client-side navigations (Next's <Link>): report each as its own
      // page view with the real current URL and title.
      _paq.push(["setCustomUrl", window.location.href]);
      _paq.push(["setDocumentTitle", document.title]);
      _paq.push(["trackPageView"]);
    }
  }, [pathname]);

  return null;
}
