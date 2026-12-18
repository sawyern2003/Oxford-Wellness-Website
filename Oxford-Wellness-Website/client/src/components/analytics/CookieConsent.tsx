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

/**
 * Quiet bottom-right paper card (never a heavy full-width bar over the hero).
 */
export default function CookieConsent() {
  const [location] = useLocation();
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
      className="fixed bottom-4 right-4 z-[60] max-w-[min(20rem,calc(100vw-2rem))] border border-[rgba(41,60,86,0.12)] bg-[#F5ECDC]/95 p-4 shadow-none backdrop-blur-md md:bottom-6 md:right-6"
    >
      <p className="mb-3 text-[11px] leading-snug text-muted-foreground md:text-xs">
        Cookies for analytics and measuring bookings stay off unless you accept them.{" "}
        <Link
          href="/cookie-policy"
          className="text-primary underline decoration-primary/30 underline-offset-2 hover:text-secondary"
        >
          Cookie policy
        </Link>
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          className="h-8 border border-[rgba(41,60,86,0.25)] bg-transparent px-3 text-[11px] font-medium text-foreground hover:border-[#293C56] md:text-xs"
          onClick={() => choose("rejected")}
        >
          Reject
        </button>
        <button
          type="button"
          className="h-8 bg-[#293C56] px-3 text-[11px] font-medium text-[#F5ECDC] hover:bg-[#293C56]/90 md:text-xs"
          onClick={() => choose("accepted")}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
