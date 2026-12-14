// Integrations are deliberately opt-in. Review /privacy before enabling any SDK.
export function initializeIntegrations(config) {
  if (config.analytics.enabled) {
    window.dispatchEvent(new CustomEvent('brinvoq:analytics-ready'));
  }
}
export function adSlot(name, config) {
  return config.ads.enabled ? `<aside class="ad-slot" data-ad-slot="${name}" aria-label="Реклама"></aside>` : '';
}
