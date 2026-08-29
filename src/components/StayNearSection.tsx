/**
 * "🏨 Stay Near <destination>" — prototype hotel discovery section.
 *
 * Demo/sample listings dynamically tied to the selected destination. Every
 * booking is handed off to an official external booking partner in a new tab;
 * TravelMate never processes payments or fakes confirmations.
 */

import { useState } from "react";
import { Check, ExternalLink, Loader2, MapPin, Star, X } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import {
  bookingPageUrl,
  formatINR,
  getDemoHotels,
  hotelImageFor,
  viewHotelUrl,
  type DemoHotel,
} from "@/data/demoHotels";
import { getCurrentCoords, hotelsNearUrl, mapsDirectionsUrl, mapsSearchUrl, openInNewTab } from "@/lib/maps";

interface StayNearDestination {
  slug: string;
  name: string;
  city?: string | null;
  state?: string | null;
}

export function StayNearSection({ destination }: { destination: StayNearDestination }) {
  const [directionsTarget, setDirectionsTarget] = useState<DemoHotel | null>(null);
  const [originText, setOriginText] = useState("");
  const [locatingKey, setLocatingKey] = useState<string | null>(null);

  const hotels = getDemoHotels(destination.slug, destination.name);
  const cityLabel = [destination.city, destination.state].filter(Boolean).join(", ") || destination.name;
  const shortName = destination.name.split(",")[0]?.trim() || destination.name;

  /** Try device geolocation for a live route; fall back to a typed origin. */
  const handleGetDirections = async (hotel: DemoHotel) => {
    setLocatingKey(hotel.key);
    try {
      const { lat, lng } = await getCurrentCoords();
      openInNewTab(mapsDirectionsUrl({ destination: `${hotel.name}, ${cityLabel}`, origin: `${lat},${lng}` }));
    } catch {
      setDirectionsTarget(hotel);
      setOriginText("");
    } finally {
      setLocatingKey(null);
    }
  };

  const submitManualDirections = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directionsTarget) return;
    openInNewTab(
      mapsDirectionsUrl({
        destination: `${directionsTarget.name}, ${cityLabel}`,
        origin: originText.trim() || undefined,
      }),
    );
    setDirectionsTarget(null);
    setOriginText("");
  };

  return (
    <section id="stay-near" aria-label={`Stays near ${shortName}`}>
      <h2 className="font-heading text-2xl font-bold text-foreground">🏨 Stay Near {destination.name}</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Handpicked sample stays around {shortName} · prices are indicative per-night rates in ₹
      </p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {hotels.map((hotel, i) => (
          <article key={hotel.key} className="flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border/60 transition-shadow hover:shadow-md">
            <div className="relative">
              <SafeImage src={hotel.image || hotelImageFor(destination.slug, i, hotel.name)} alt={hotel.name} className="h-44 w-full object-cover" />
              <span className="absolute bottom-2 left-2 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {formatINR(hotel.pricePerNight)} <span className="font-normal opacity-80">/ night</span>
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-heading text-base font-bold leading-snug text-foreground">{hotel.name}</h3>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground">
                  <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" /> {hotel.rating.toFixed(1)}
                </span>
              </div>
              <p className="mt-1 flex items-start gap-1.5 text-xs text-muted-foreground">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /> {hotel.location}
              </p>
              <p className="mt-1 text-xs font-medium text-primary">📍 {hotel.distance}</p>

              <ul className="mt-3 flex flex-wrap gap-1.5">
                {hotel.amenities.slice(0, 4).map((a) => (
                  <li key={a} className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
                    <Check className="h-3 w-3 text-accent-green" /> {a}
                  </li>
                ))}
                {hotel.amenities.length > 4 && (
                  <li className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">+{hotel.amenities.length - 4} more</li>
                )}
              </ul>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => openInNewTab(bookingPageUrl(hotel, cityLabel))}
                  className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:col-span-1"
                >
                  Book Now <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </button>
                <button
                  type="button"
                  onClick={() => openInNewTab(viewHotelUrl(hotel, cityLabel))}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-input bg-background px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  View Hotel
                </button>
                <button
                  type="button"
                  onClick={() => openInNewTab(mapsSearchUrl(`${hotel.name}, ${cityLabel}`))}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent-orange px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-orange/90"
                >
                  🗺️ View on Google Maps
                </button>
                <button
                  type="button"
                  onClick={() => handleGetDirections(hotel)}
                  disabled={locatingKey === hotel.key}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-accent-green/40 bg-background px-3 py-2.5 text-sm font-semibold text-accent-green transition-colors hover:bg-accent-green/10 disabled:opacity-60"
                >
                  {locatingKey === hotel.key ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <span aria-hidden>🗺️</span>}
                  Get Directions
                </button>
              </div>

              {directionsTarget?.key === hotel.key && (
                <form onSubmit={submitManualDirections} className="mt-3 rounded-xl border border-border bg-muted/50 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-foreground">Route to {directionsTarget.name}</p>
                    <button type="button" onClick={() => setDirectionsTarget(null)} aria-label="Close directions form" className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <input
                    value={originText}
                    onChange={(e) => setOriginText(e.target.value)}
                    placeholder="Your starting point (e.g., Delhi Airport)"
                    className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-ring focus:ring-2"
                  />
                  <button type="submit" className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent-green px-3 py-2 text-sm font-semibold text-accent-green-foreground transition-colors hover:bg-accent-green/90">
                    Show Route on Google Maps
                  </button>
                  <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                    Location permission was unavailable — enter any starting point above. Google Maps will calculate the live distance and travel time.
                  </p>
                </form>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => openInNewTab(hotelsNearUrl(`Hotels near ${destination.name}`))}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-accent-orange/50 bg-background px-6 py-3 text-sm font-semibold text-accent-orange transition-colors hover:bg-accent-orange/10"
        >
          🗺️ Explore More Hotels on Google Maps
        </button>
        <p className="max-w-xl text-center text-[11px] leading-relaxed text-muted-foreground">
          Prototype listings are sample data for demonstration. “Book Now” opens an official external booking
          partner (Booking.com) in a new tab — availability and payment are handled entirely there, never on TravelMate.
        </p>
      </div>
    </section>
  );
}
