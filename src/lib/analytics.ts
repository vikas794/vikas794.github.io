type GtagArgs = unknown[];

declare global {
  interface Window {
    dataLayer?: GtagArgs[];
    gtag?: (...args: GtagArgs) => void;
  }
}

export type AnalyticsEventName =
  | "resume_pdf_download"
  | "case_study_drawer_expand"
  | "email_copy"
  | "contact_channel_click"
  | "hero_request_sent"
  | "hero_failure_toggle"
  | "case_visual_control"
  | "nav_rail_click"
  | "palette_open";

function ensureGtag(): (...args: GtagArgs) => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: GtagArgs) {
      window.dataLayer?.push(args);
    };
  }
  return window.gtag;
}

let initialized = false;

// GA4 is optional and configured with VITE_GA4_ID at build time. When the ID
// is present the gtag script is appended with async so it does not delay paint.
// When absent, events still land in window.dataLayer for local verification.
export function initAnalytics(): void {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  const gaId = import.meta.env.VITE_GA4_ID as string | undefined;
  const gtag = ensureGtag();
  if (!gaId) return;
  if (!document.querySelector<HTMLScriptElement>("script[data-ga4]")) {
    const script = document.createElement("script");
    script.async = true;
    script.dataset.ga4 = "true";
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  }
  gtag("js", new Date());
  gtag("config", gaId, { anonymize_ip: true });
}

export function trackEvent(
  name: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === "undefined") return;
  ensureGtag()("event", name, params);
}
