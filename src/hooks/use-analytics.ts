/**
 * Analytics Hook
 * 
 * A flexible, cookie-free analytics hook that can be easily integrated
 * with various analytics providers while respecting user privacy.
 * 
 * Features:
 * - Cookie-free tracking
 * - Privacy-first approach
 * - Easy provider integration
 * - TypeScript support
 * - Lightweight and performant
 */

import { useCallback, useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Analytics event types
export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, string | number | boolean>;
  timestamp?: number;
}

// Page view event
export interface PageViewEvent extends Omit<AnalyticsEvent, 'name'> {
  name: 'page_view';
  properties: {
    path: string;
    title: string;
    referrer?: string;
    userAgent?: string;
  };
}

// Custom event types for the marketing site
export interface CustomEvents {
  search_query: {
    query: string;
    source: 'hero' | 'navbar';
  };
  service_card_click: {
    service: string;
    position: number;
  };
  contact_form_submit: {
    form_type: 'contact' | 'newsletter';
    success: boolean;
  };
  theme_toggle: {
    from_theme: 'light' | 'dark';
    to_theme: 'light' | 'dark';
  };
  blog_post_click: {
    post_title: string;
    post_slug: string;
    source: 'blog_list' | 'related_posts';
  };
  external_link_click: {
    url: string;
    text: string;
    location: string;
  };
}

// Analytics configuration
interface AnalyticsConfig {
  debug?: boolean;
  enableInDev?: boolean;
  providers?: AnalyticsProvider[];
}

// Analytics provider interface
interface AnalyticsProvider {
  name: string;
  initialize: () => Promise<void> | void;
  track: (event: AnalyticsEvent) => Promise<void> | void;
  identify?: (userId: string, traits?: Record<string, string | number | boolean>) => Promise<void> | void;
}

// Google Analytics provider
class GoogleAnalyticsProvider implements AnalyticsProvider {
  name = 'Google Analytics';
  private trackingId: string;
  private initialized = false;

  constructor(trackingId: string) {
    this.trackingId = trackingId;
  }

  async initialize() {
    if (this.initialized || typeof window === 'undefined') return;

    // Load gtag script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${this.trackingId}`;
    document.head.appendChild(script);

    // Initialize gtag
    window.gtag = window.gtag || function(...args: unknown[]) {
      (window.gtag.q = window.gtag.q || []).push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', this.trackingId, {
      send_page_view: false, // We'll handle page views manually
      anonymize_ip: true,
    });

    this.initialized = true;
  }

  track(event: AnalyticsEvent) {
    if (!this.initialized || typeof window === 'undefined' || !window.gtag) return;

    if (event.name === 'page_view') {
      window.gtag('config', this.trackingId, {
        page_path: event.properties?.path,
        page_title: event.properties?.title,
      });
    } else {
      window.gtag('event', event.name, {
        ...event.properties,
        timestamp: event.timestamp || Date.now(),
      });
    }
  }
}

// Simple analytics provider (for custom analytics)
class SimpleAnalyticsProvider implements AnalyticsProvider {
  name = 'Simple Analytics';
  private endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  initialize() {
    // No initialization needed for simple analytics
  }

  async track(event: AnalyticsEvent) {
    if (typeof window === 'undefined') return;

    try {
      await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...event,
          timestamp: event.timestamp || Date.now(),
          session_id: this.getSessionId(),
          user_agent: navigator.userAgent,
          url: window.location.href,
          referrer: document.referrer,
        }),
      });
    } catch (error) {
      console.warn('Analytics tracking failed:', error);
    }
  }

  private getSessionId(): string {
    // Generate a simple session ID (not stored in cookies)
    const key = 'analytics_session_id';
    let sessionId = sessionStorage.getItem(key);
    if (!sessionId) {
      sessionId = Math.random().toString(36).substring(2) + Date.now().toString(36);
      sessionStorage.setItem(key, sessionId);
    }
    return sessionId;
  }
}

// Default configuration
const defaultConfig: AnalyticsConfig = {
  debug: process.env.NODE_ENV === 'development',
  enableInDev: false,
  providers: [],
};

// Initialize providers based on environment variables
function initializeProviders(): AnalyticsProvider[] {
  const providers: AnalyticsProvider[] = [];

  // Google Analytics
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (gaId) {
    providers.push(new GoogleAnalyticsProvider(gaId));
  }

  // Custom analytics endpoint
  const analyticsEndpoint = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT;
  if (analyticsEndpoint) {
    providers.push(new SimpleAnalyticsProvider(analyticsEndpoint));
  }

  return providers;
}

// Analytics manager
class AnalyticsManager {
  private config: AnalyticsConfig;
  private providers: AnalyticsProvider[];
  private initialized = false;

  constructor(config: AnalyticsConfig = {}) {
    this.config = { ...defaultConfig, ...config };
    this.providers = config.providers || initializeProviders();
  }

  async initialize() {
    if (this.initialized) return;

    // Don't initialize in development unless explicitly enabled
    if (process.env.NODE_ENV === 'development' && !this.config.enableInDev) {
      if (this.config.debug) {
        console.log('Analytics disabled in development mode');
      }
      return;
    }

    // Initialize all providers
    await Promise.all(
      this.providers.map(async (provider) => {
        try {
          await provider.initialize();
          if (this.config.debug) {
            console.log(`Initialized ${provider.name}`);
          }
        } catch (error) {
          console.warn(`Failed to initialize ${provider.name}:`, error);
        }
      })
    );

    this.initialized = true;
  }

  track(event: AnalyticsEvent) {
    if (!this.initialized) return;

    if (this.config.debug) {
      console.log('Analytics event:', event);
    }

    // Track with all providers
    this.providers.forEach((provider) => {
      try {
        provider.track(event);
      } catch (error) {
        console.warn(`Failed to track event with ${provider.name}:`, error);
      }
    });
  }

  identify(userId: string, traits?: Record<string, string | number | boolean>) {
    if (!this.initialized) return;

    this.providers.forEach((provider) => {
      if (provider.identify) {
        try {
          provider.identify(userId, traits);
        } catch (error) {
          console.warn(`Failed to identify user with ${provider.name}:`, error);
        }
      }
    });
  }
}

// Global analytics instance
let analyticsInstance: AnalyticsManager | null = null;

function getAnalyticsInstance(): AnalyticsManager {
  if (!analyticsInstance) {
    analyticsInstance = new AnalyticsManager();
  }
  return analyticsInstance;
}

// Main analytics hook
export function useAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    const analytics = getAnalyticsInstance();
    analytics.initialize();
  }, []);

  // Track page views automatically
  useEffect(() => {
    const analytics = getAnalyticsInstance();
    
    const pageViewEvent: PageViewEvent = {
      name: 'page_view',
      properties: {
        path: pathname,
        title: document.title,
        referrer: document.referrer,
        userAgent: navigator.userAgent,
      },
      timestamp: Date.now(),
    };

    analytics.track(pageViewEvent);
  }, [pathname]);

  // Track custom events
  const track = useCallback(<T extends keyof CustomEvents>(
    eventName: T,
    properties: CustomEvents[T]
  ) => {
    const analytics = getAnalyticsInstance();
    analytics.track({
      name: eventName,
      properties,
      timestamp: Date.now(),
    });
  }, []);

  // Track generic events
  const trackEvent = useCallback((event: AnalyticsEvent) => {
    const analytics = getAnalyticsInstance();
    analytics.track(event);
  }, []);

  // Identify user
  const identify = useCallback((userId: string, traits?: Record<string, string | number | boolean>) => {
    const analytics = getAnalyticsInstance();
    analytics.identify(userId, traits);
  }, []);

  return {
    track,
    trackEvent,
    identify,
  };
}

// Utility hooks for common tracking scenarios
export function useSearchTracking() {
  const { track } = useAnalytics();

  return useCallback((query: string, source: 'hero' | 'navbar') => {
    track('search_query', { query, source });
  }, [track]);
}

export function useServiceTracking() {
  const { track } = useAnalytics();

  return useCallback((service: string, position: number) => {
    track('service_card_click', { service, position });
  }, [track]);
}

export function useThemeTracking() {
  const { track } = useAnalytics();

  return useCallback((fromTheme: 'light' | 'dark', toTheme: 'light' | 'dark') => {
    track('theme_toggle', { from_theme: fromTheme, to_theme: toTheme });
  }, [track]);
}

export function useBlogTracking() {
  const { track } = useAnalytics();

  return useCallback((
    postTitle: string,
    postSlug: string,
    source: 'blog_list' | 'related_posts'
  ) => {
    track('blog_post_click', { post_title: postTitle, post_slug: postSlug, source });
  }, [track]);
}

// Type declarations for gtag
interface GtagFunction {
  (...args: unknown[]): void;
  q?: unknown[][];
}

declare global {
  interface Window {
    gtag: GtagFunction;
  }
}

export default useAnalytics;
