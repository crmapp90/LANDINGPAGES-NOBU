/**
 * Dynamic KPR Lead & CTA Event Tracking Utility
 * Standardized for Meta Pixel (fbpq), Google Tag Manager (dataLayer), and custom analytics.
 */

export interface TrackingEvent {
  ctaId: string; // e.g. 'hero-primary', 'calculator-submit', 'floating-wa', 'sticky-mobile-cta'
  label: string; // e.g. 'Hero WhatsApp Consultation'
  location: string; // e.g. 'Hero Section'
  value?: number; // optional lead value
}

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

export function trackCTA(event: TrackingEvent) {
  // 1. Console developer logging with high-visibility formatting
  console.log(
    `%c[TRACKING EVENT] 🎯 CTA Clicked: ${event.label} (${event.ctaId}) in ${event.location}`,
    "background: #0f766e; color: #fff; padding: 4px 8px; border-radius: 4px; font-weight: bold;"
  );

  // 2. Google Tag Manager / GA4 DataLayer integration
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "kpr_cta_click",
      cta_id: event.ctaId,
      cta_label: event.label,
      cta_location: event.location,
      timestamp: new Date().toISOString(),
    });

    // 3. Meta Pixel (Facebook Pixel) standard Lead tracking if initialized
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", "KPR_CTA_Click", {
        content_name: event.label,
        content_category: "Mortgage Lead Acquisition",
        content_ids: [event.ctaId],
        value: event.value || 1.0,
        currency: "IDR",
      });
    }

    // 4. Google Analytics gtag.js direct integration if initialized
    if (typeof window.gtag === "function") {
      window.gtag("event", "click_whatsapp_cta", {
        event_category: "Engagement",
        event_label: event.label,
        value: event.value || 1,
      });
    }
  }
}
