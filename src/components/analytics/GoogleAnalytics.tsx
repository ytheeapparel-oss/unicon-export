"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackGaEvent } from "@/lib/analytics";

/**
 * Loads GA4 (gtag.js) and attaches a delegated click listener for
 * WhatsApp, email, and telephone contact links across all pages.
 */
export function GoogleAnalytics() {
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const pagePath = window.location.pathname;
      const label =
        anchor.getAttribute("aria-label") ||
        anchor.textContent?.trim().slice(0, 80) ||
        "Link";

      if (href.includes("wa.me/") || href.includes("api.whatsapp.com/")) {
        trackGaEvent("click_whatsapp_desk", {
          event_category: "B2B Communication",
          event_label: label,
          page_path: pagePath,
          link_url: href,
        });
      } else if (href.startsWith("mailto:")) {
        trackGaEvent("click_email_desk", {
          event_category: "B2B Communication",
          event_label: label,
          email_address: href.replace(/^mailto:/i, "").split("?")[0],
          page_path: pagePath,
        });
      } else if (href.startsWith("tel:")) {
        trackGaEvent("click_phone_desk", {
          event_category: "B2B Communication",
          event_label: label,
          phone_number: href.replace(/^tel:/i, ""),
          page_path: pagePath,
        });
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            send_page_view: true
          });
        `}
      </Script>
    </>
  );
}
