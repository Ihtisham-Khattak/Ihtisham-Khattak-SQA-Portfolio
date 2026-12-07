// Safe analytics event dispatcher for GA4 / GTM when configured in index.html or hosting.
// Never assumes or fabricates tracking IDs.
export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...params });
    }
  } catch {
    // Ignore analytics errors so UI interactions never break.
  }
}
