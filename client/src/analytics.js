// Kleiner Helfer: schiebt ein benanntes Event in den GTM-dataLayer.
// Die Trigger im GTM-Container (GTM-PFPJLFVW) hören auf diese Event-Namen.
export function track(event) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event });
}
