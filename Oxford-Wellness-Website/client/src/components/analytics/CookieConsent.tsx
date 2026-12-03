import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  OPEN_COOKIE_SETTINGS_EVENT,
  loadGoogleAnalytics,
  readAnalyticsConsent,
  saveAnalyticsConsent,
  trackSanitizedPageView,
  type AnalyticsConsent,
} from "@/lib/analytics";
import { dispatchCookieBannerChange } from "@/lib/consent";
import { googleAdsConfigured, initGoogleAds } from "@/lib/googleAds";

export default function CookieConsent() {
  const [location] = useLocation();
  // Start closed on SSR + first client paint so hydrateRoot matches prerendered
  // HTML (localStorage is unavailable during prerender). Open after mount when
  // the visitor has not chosen yet.
  const [choice, setChoice] = useState<AnalyticsConsent | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = readAnalyticsConsent();
    setChoice(stored);
    setOpen(stored === null);
  }, []);

  useEffect(() => {
    if (googleAdsConfigured()) initGoogleAds();
  }, []);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, show);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, show);
  }, []);

  // Keep sticky CTAs in sync (including first paint for first-time visitors).
  useEffect(() => {
    dispatchCookieBannerChange(open);
  }, [open]);

  useEffect(() => {
    if (choice !== "accepted") return;
    loadGoogleAnalytics();
    trackSanitizedPageView();
  }, [choice, location]);

  function choose(value: AnalyticsConsent) {
    setChoice(value);
    setOpen(false);
    saveAnalyticsConsent(value);
  }

  if (!open) return null;

  return (
    <div
      role="region"
      aria-label="Cookie choices"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border/70 bg-background/95 backdrop-blur-sm"
    >
      <div className="container-page flex flex-row flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2 md:flex-nowrap md:py-2.5">
        <p className="min-w-0 flex-1 text-[11px] leading-snug text-muted-foreground md:truncate md:text-xs md:leading-none">
          Cookies for analytics and measuring bookings stay off unless you accept them.{" "}
          <Link
            href="/cookie-policy"
            className="text-primary underline decoration-primary/30 underline-offset-2 hover:text-secondary"
          >
            Cookie policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className="h-8 rounded-full border border-border bg-white px-3 text-[11px] font-medium text-foreground hover:text-primary md:h-8 md:px-3.5 md:text-xs"
            onClick={() => choose("rejected")}
          >
            Reject
          </button>
          <button
            type="button"
            className="h-8 rounded-full bg-secondary px-3 text-[11px] font-medium text-secondary-foreground hover:bg-secondary/90 md:h-8 md:px-3.5 md:text-xs"
            onClick={() => choose("accepted")}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
