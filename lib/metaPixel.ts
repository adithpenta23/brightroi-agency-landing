// Client-side helpers for firing Meta Pixel events safely.
// Reads NEXT_PUBLIC_META_PIXEL_ID — if it's not set, calls are silently
// skipped (so the page still works before you plug in a real Pixel ID).

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function isPixelConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID);
}

/**
 * Fires a Meta Pixel event client-side.
 * `eventId` should match the `event_id` sent to the Conversions API for the
 * same action, so Meta can de-duplicate the browser + server events.
 */
export function trackPixelEvent(
  eventName: string,
  params?: Record<string, unknown>,
  eventId?: string
) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `[MetaPixel] fbq not available — skipped "${eventName}" event (Pixel ID likely not configured).`
      );
    }
    return;
  }

  const options = eventId ? { eventID: eventId } : undefined;
  window.fbq("track", eventName, params ?? {}, options);
}

/** Reads a cookie value by name (browser-only). */
export function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

/** Reads Meta's own click/browser-id cookies for Conversions API matching. */
export function getFacebookCookies() {
  return {
    fbp: getCookie("_fbp"),
    fbc: getCookie("_fbc"),
  };
}
