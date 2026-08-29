/**
 * Google Maps deep-link helpers.
 *
 * Uses the official "Maps URLs" API patterns (maps.search / maps.dir), so every
 * link opens the real Google Maps experience in a new tab — TravelMate never
 * renders fake routes, fake distances or fake travel times itself.
 */

export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * Opens the exact selected destination. Prefers a precise named query
 * (name + city + state resolve straight to the correct place pin); falls back
 * to stored coordinates when available, or coordinates-first when no name.
 */
export function mapsPlaceUrl(opts: {
  name?: string | null;
  city?: string | null;
  state?: string | null;
  lat?: number | null;
  lon?: number | null;
}): string {
  const label = [opts.name, opts.city, opts.state].filter(Boolean).join(", ").trim();
  if (label) return mapsSearchUrl(label);
  if (typeof opts.lat === "number" && typeof opts.lon === "number") {
    return mapsSearchUrl(`${opts.lat},${opts.lon}`);
  }
  return "https://www.google.com/maps";
}

/**
 * Directions URL. `origin` may be "lat,lng" (device geolocation) or free text
 * typed by the user. Google Maps computes the real route, distance and ETA.
 */
export function mapsDirectionsUrl(opts: {
  destination: string;
  origin?: string | undefined;
  mode?: "driving" | "walking" | "transit" | "bicycling";
}): string {
  const params = new URLSearchParams({
    api: "1",
    destination: opts.destination,
    travelmode: opts.mode ?? "driving",
  });
  if (opts.origin && opts.origin.trim()) params.set("origin", opts.origin.trim());
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/** "Explore more hotels near <place>" search URL. */
export function hotelsNearUrl(placeLabel: string): string {
  return mapsSearchUrl(`Hotels near ${placeLabel}`);
}

/** Promise wrapper around navigator.geolocation (rejects if unavailable/denied). */
export function getCurrentCoords(timeoutMs = 8000): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      reject(new Error("Geolocation is not supported on this device."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(err instanceof Error ? err : new Error("Location permission unavailable.")),
      { enableHighAccuracy: false, timeout: timeoutMs, maximumAge: 5 * 60 * 1000 },
    );
  });
}

/** Opens a URL in a new browser tab, safely detached from this app. */
export function openInNewTab(url: string): void {
  if (typeof window !== "undefined") window.open(url, "_blank", "noopener,noreferrer");
}
