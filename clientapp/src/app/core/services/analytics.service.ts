import { Injectable } from '@angular/core';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsPayload = Record<
  string,
  string | number | boolean | null | undefined
>;

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private readonly storageKey = 'portfolio_analytics_debug';

  track(event: string, data: AnalyticsPayload = {}): void {
    if (typeof window === 'undefined') return;

    const cleanData = this.cleanPayload(data);

    const payload = {
      event,
      ...cleanData,
      timestamp: new Date().toISOString()
    };

    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push(payload);

    if (typeof window.gtag === 'function') {
      window.gtag('event', event, cleanData);
    }

    this.saveDebugEvent(payload);
    try {
  const debugEnabled =
    typeof window !== 'undefined' &&
    sessionStorage.getItem('portfolio_debug_analytics_enabled') === 'true';

  if (debugEnabled) {
    console.log('[Analytics]', payload);
  }
} catch {
  // no-op
}
  }

  trackPageView(page: string, data: AnalyticsPayload = {}): void {
    this.track('express_page_view', { page, ...data });
  }

  trackCtaClick(data: AnalyticsPayload): void {
    this.track('express_cta_click', data);
  }

  trackModalOpen(data: AnalyticsPayload): void {
    this.track('express_modal_open', data);
  }

  trackModalClose(data: AnalyticsPayload): void {
    this.track('express_modal_close', data);
  }

  trackServiceInterest(service: string, data: AnalyticsPayload = {}): void {
    this.track('express_service_interest', { service, ...data });
  }

  trackSelection(selection: string): void {
    this.track('selector_click', { selection });
  }

  private cleanPayload(data: AnalyticsPayload): AnalyticsPayload {
    return Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== undefined && value !== '')
    );
  }

  private saveDebugEvent(payload: Record<string, unknown>): void {
    try {
      const raw = sessionStorage.getItem(this.storageKey);
      const current = raw ? JSON.parse(raw) : [];
      current.push(payload);
      sessionStorage.setItem(this.storageKey, JSON.stringify(current.slice(-100)));
    } catch {
      // no-op
    }
  }
}