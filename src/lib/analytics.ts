export const GA_MEASUREMENT_ID = "G-RDCG81M0M5";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Safely sends a GA4 event via window.gtag if available.
 */
export function trackGaEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  const cleanParams = params
    ? Object.fromEntries(
        Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
      )
    : undefined;

  window.gtag("event", eventName, cleanParams);
}
