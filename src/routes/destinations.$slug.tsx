import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { SafeImage } from "@/components/SafeImage";
import { RouteMapCard } from "@/components/RouteMapCard";
import { getRoute, type RouteResult } from "@/lib/trip.functions";
import { StayNearSection } from "@/components/StayNearSection";
import { getFoodCards } from "@/data/famousFoods";
import { getNearbyAttractions, getAttractionDetails, type NearbyAttraction } from "@/data/nearbyAttractions";
import { mapsPlaceUrl, mapsSearchUrl, openInNewTab } from "@/lib/maps";
import {
  MapPin, Star, ArrowLeft, Clock, DollarSign, Globe, Loader2, Landmark, UtensilsCrossed,
  Compass, ShieldAlert, Bus, Info, Navigation, ShoppingBag, Thermometer, Ticket, Sparkles, Route as RouteIcon,
  CheckCircle2, X, ExternalLink, Lightbulb,
} from "lucide-react";

export const Route = createFileRoute("/destinations/$slug")({
  component: DestinationDetailPage,
  head: ({ params }) => ({
    meta: [
      { title: "Destination — Travel Mate" },
      { name: "description", content: "Explore this Indian destination on Travel Mate." },
      { property: "og:title", content: "Destination — Travel Mate" },
      { property: "og:description", content: "Explore this Indian destination on Travel Mate." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `/destinations/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `/destinations/${params.slug}` }],
  }),
});

type Nearby = { name?: string; distance?: string; description?: string; why?: string; image?: string };

const EMERGENCY_LABELS: Array<[string, string]> = [
  ["emergency", "All-in-one emergency"],
  ["police", "Police"],
  ["ambulance", "Ambulance"],
  ["fire", "Fire"],
  ["hospital", "Nearest major hospital"],
  ["women_helpline", "Women's helpline"],
  ["tourist_help", "Tourist helpline"],
];

function DestinationDetailPage() {
  const { slug } = Route.useParams();

  const { data: destination, isLoading, isError, error } = useQuery({
    queryKey: ["destination", slug],
    queryFn: async () => {
      const { data, error: dbError } = await supabase.from("destinations").select("*").eq("slug", slug).maybeSingle();
      if (dbError) throw dbError;
      return data;
    },
  });

  const { data: restaurants } = useQuery({
    queryKey: ["restaurants-by-destination", destination?.id],
    queryFn: async () => {
      const { data } = await supabase.from("restaurants").select("*").eq("destination_id", destination!.id).limit(3);
      return data ?? [];
    },
    enabled: !!destination?.id,
  });

  const { data: attractions } = useQuery({
    queryKey: ["attractions-by-destination", destination?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("attractions")
        .select("*")
        .eq("destination_id", destination!.id)
        .order("name");
      return data ?? [];
    },
    enabled: !!destination?.id,
  });

  const routeFn = useServerFn(getRoute);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [route, setRoute] = useState<RouteResult | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [selectedAttraction, setSelectedAttraction] = useState<NearbyAttraction | null>(null);

  const calculateRoute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!from.trim() || !to.trim()) return;
    setRouteLoading(true);
    setRouteError(null);
    try {
      const result = await routeFn({ data: { from: from.trim(), to: to.trim() } });
      setRoute(result);
    } catch (err) {
      setRoute(null);
      setRouteError(err instanceof Error ? err.message : "Could not calculate this route. Please try again.");
    } finally {
      setRouteLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !destination) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-background px-6 text-center">
        <h1 className="font-heading text-2xl font-bold text-foreground">
          {isError ? "We could not load this destination" : "Destination not found"}
        </h1>
        <p className="max-w-md text-muted-foreground">
          {isError
            ? (error instanceof Error ? error.message : "Please check your connection and try again.")
            : `No destination matches "${slug}". It may have been renamed or removed.`}
        </p>
        <Link to="/destinations" className="rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground">
          Browse all destinations
        </Link>
      </div>
    );
  }

  const nearby = (Array.isArray(destination.nearby_places) ? destination.nearby_places : []) as Nearby[];
  const emergency = (destination.emergency_info ?? {}) as Record<string, string>;
  const shopping = (Array.isArray(destination.shopping_places) ? destination.shopping_places : []) as Array<{ name?: string; what_to_buy?: string }>;

  const foodCards = getFoodCards(slug, destination.famous_food ?? []);
  const nearbyPlaces = getNearbyAttractions(slug, nearby, {
    name: destination.name,
    city: destination.city,
    state: destination.state,
  });

  const location = [destination.address, destination.city, destination.state, destination.country]
    .filter(Boolean)
    .join(", ");

  const handleOpenAttraction = (item: { name: string; description?: string | null | undefined; image?: string | null | undefined; short_description?: string | null | undefined; address?: string | null | undefined } | string) => {
    const details = getAttractionDetails(item, {
      name: destination.name,
      city: destination.city,
      state: destination.state,
      slug: destination.slug,
    });
    setSelectedAttraction(details);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px]">
        <SafeImage src={destination.hero_image} alt={destination.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="container-tight text-white">
            <Link to="/destinations" className="mb-4 inline-flex items-center gap-1 text-sm font-medium hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to destinations
            </Link>
            <h1 className="font-heading text-4xl font-bold md:text-6xl lg:text-7xl">{destination.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {[destination.city, destination.state, destination.country].filter(Boolean).join(", ")}</span>
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {destination.rating}</span>
              {destination.languages?.length ? (
                <span className="flex items-center gap-1"><Globe className="h-4 w-4" /> {destination.languages.join(", ")}</span>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="container-tight py-12">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <section>
              <h2 className="font-heading text-2xl font-bold text-foreground">Overview</h2>
              {location && (
                <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {location}
                </p>
              )}
              <p className="mt-4 text-lg leading-relaxed text-foreground/80">{destination.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openInNewTab(
                      mapsPlaceUrl({
                        name: destination.name,
                        city: destination.city,
                        state: destination.state,
                        lat: destination.latitude,
                        lon: destination.longitude,
                      }),
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                >
                  📍 View on Google Maps
                </button>
                <a
                  href="#stay-near"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-input bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  🏨 Stays near this destination
                </a>
              </div>
              {destination.why_famous && (
                <p className="mt-4 leading-relaxed text-foreground/80">
                  <span className="font-semibold text-foreground">Why it is famous: </span>{destination.why_famous}
                </p>
              )}
              {destination.culture && (
                <p className="mt-4 leading-relaxed text-foreground/80">
                  <span className="font-semibold text-foreground">Culture: </span>{destination.culture}
                </p>
              )}
              {destination.tourist_notes?.length ? (
                <div className="mt-4 rounded-xl border border-border p-4">
                  <div className="flex items-center gap-2 font-semibold text-foreground">
                    <Sparkles className="h-4 w-4 text-primary" /> Things tourists should know
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {destination.tourist_notes.map((n) => <li key={n}>{n}</li>)}
                  </ul>
                </div>
              ) : null}
            </section>

            <StayNearSection
              destination={{
                slug: destination.slug,
                name: destination.name,
                city: destination.city,
                state: destination.state,
              }}
            />

            {destination.history && (
              <section>
                <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-foreground">
                  <Landmark className="h-5 w-5 text-primary" /> History & heritage
                </h2>
                <p className="mt-4 leading-relaxed text-foreground/80">{destination.history}</p>
              </section>
            )}

            {/* Local Attractions Section */}
            {(attractions?.length || destination.popular_attractions?.length) ? (
              <section>
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-foreground">
                    <Compass className="h-5 w-5 text-primary" /> Local attractions
                  </h2>
                  <span className="text-xs font-medium text-muted-foreground">Click any card for full details & map</span>
                </div>

                {attractions?.length ? (
                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    {attractions.map((a) => {
                      // Resolve once so the card and the detail popup render the EXACT same image.
                      const det = getAttractionDetails(a, destination);
                      return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => handleOpenAttraction(a)}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-orange/50 hover:shadow-lg"
                      >
                        <div className="relative h-44 w-full overflow-hidden bg-muted">
                          <SafeImage src={det.image} alt={det.name} noFoodFallback className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          <span className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                            Click for Details
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col p-4">
                          <h3 className="font-heading text-base font-bold text-foreground transition-colors group-hover:text-accent-orange">
                            {a.name}
                          </h3>
                          <p className="mt-1 flex-1 text-sm text-muted-foreground line-clamp-2">{a.short_description ?? a.description}</p>
                          {a.address && (
                            <p className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground">
                              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /> {a.address}
                            </p>
                          )}
                          <div className="mt-3 flex items-center gap-1 text-xs font-bold text-accent-orange">
                            View details & Google Maps →
                          </div>
                        </div>
                      </button>
                      );
                      })}
                  </div>
                ) : destination.popular_attractions?.length ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {destination.popular_attractions.map((aName) => {
                      const details = getAttractionDetails(aName, destination);
                      return (
                        <button
                          key={aName}
                          type="button"
                          onClick={() => setSelectedAttraction(details)}
                          className="group flex items-start gap-3 rounded-xl border border-border bg-card p-3.5 text-left transition-all duration-200 hover:border-accent-orange/50 hover:bg-accent hover:shadow-sm"
                        >
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                            <SafeImage src={details.image} alt={details.name} noFoodFallback className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-heading text-sm font-bold text-foreground group-hover:text-accent-orange">
                              {aName}
                            </div>
                            <div className="truncate text-xs text-muted-foreground mt-0.5">
                              {details.why || details.description}
                            </div>
                            <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-primary">
                              <span>Details & Map</span>
                              <span className="transition-transform group-hover:translate-x-0.5">→</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </section>
            ) : null}

            {/* Shopping places */}
            {shopping.length > 0 && (
              <section>
                <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-foreground">
                  <ShoppingBag className="h-5 w-5 text-primary" /> Shopping places
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {shopping.map((s, i) => (
                    <div key={`${s.name}-${i}`} className="rounded-xl border border-border p-4">
                      <h3 className="font-heading text-base font-bold text-foreground">{s.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{s.what_to_buy}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Famous Food */}
            {foodCards.length ? (
              <section>
                <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-foreground">
                  <UtensilsCrossed className="h-5 w-5 text-primary" /> Famous food
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {foodCards.map((f) => (
                    <div key={f.name} className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border/60 transition-shadow hover:shadow-md">
                      <div className="relative">
                        <SafeImage src={f.image} alt={f.name} className="h-36 w-full object-cover" />
                        {f.localSpecialty && (
                          <span className="absolute bottom-2 left-2 rounded-full bg-accent-orange px-3 py-1 text-[11px] font-semibold text-white">
                            Local specialty
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="font-heading text-base font-bold leading-snug text-foreground">{f.name}</h3>
                        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Nearby important places */}
            {nearbyPlaces.length > 0 && (
              <section>
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-2xl font-bold text-foreground">Nearby important places</h2>
                  <span className="text-xs font-medium text-muted-foreground">Tap any place for details & map</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Excursions and heritage landmarks surrounding {destination.name}.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {nearbyPlaces.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setSelectedAttraction(p)}
                      className={`group flex flex-col rounded-xl border p-4 text-left transition-all ${
                        selectedAttraction?.name === p.name
                          ? "border-accent-orange bg-accent-orange/5 shadow-sm"
                          : "border-border hover:border-accent-orange/40 hover:bg-accent"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-base font-bold text-foreground group-hover:text-accent-orange">{p.name}</h3>
                        <span className="shrink-0 text-xs font-semibold text-primary">{p.distance ?? "—"}</span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                      <div className="mt-3 flex items-center gap-1 text-xs font-bold text-accent-orange">
                        View details & directions →
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Selected Attraction Modal / Expanded View */}
            {selectedAttraction && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl md:p-8">
                  {/* Close button */}
                  <button
                    type="button"
                    onClick={() => setSelectedAttraction(null)}
                    aria-label="Close details"
                    className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground shadow-md backdrop-blur-sm transition-colors hover:bg-accent"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  {/* Attraction Image */}
                  {selectedAttraction.image && (
                    <div className="relative -mx-6 -mt-6 mb-6 h-56 md:h-64 overflow-hidden rounded-t-3xl bg-muted md:-mx-8 md:-mt-8">
                      <SafeImage src={selectedAttraction.image} alt={selectedAttraction.name} noFoodFallback className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-6 right-6 text-white">
                        <span className="rounded-full bg-accent-orange px-3 py-1 text-xs font-bold text-white shadow-sm">
                          {destination.name}
                        </span>
                        <h3 className="mt-2 font-heading text-2xl md:text-3xl font-extrabold text-white">
                          {selectedAttraction.name}
                        </h3>
                      </div>
                    </div>
                  )}

                  {!selectedAttraction.image && (
                    <div className="mb-4">
                      <span className="rounded-full bg-accent-orange px-3 py-1 text-xs font-bold text-white">
                        {destination.name}
                      </span>
                      <h3 className="mt-2 font-heading text-2xl font-bold text-foreground">
                        {selectedAttraction.name}
                      </h3>
                    </div>
                  )}

                  {/* Description */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">About this attraction</h4>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/90 md:text-base">
                        {selectedAttraction.description}
                      </p>
                    </div>

                    {/* Why visit */}
                    {selectedAttraction.why && (
                      <div className="rounded-xl border border-border/80 bg-muted/40 p-4">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                          <Sparkles className="h-4 w-4" /> Why Visit
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                          {selectedAttraction.why}
                        </p>
                      </div>
                    )}

                    {/* Distance & Travel Time Grid */}
                    <div className="grid gap-3 sm:grid-cols-2">
                      {selectedAttraction.distance && (
                        <div className="rounded-xl border border-border p-3.5">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            <MapPin className="h-3.5 w-3.5 text-accent-orange" /> Distance from Centre
                          </div>
                          <div className="mt-1 text-sm font-semibold text-foreground">
                            {selectedAttraction.distance}
                          </div>
                        </div>
                      )}

                      {selectedAttraction.travelTime && (
                        <div className="rounded-xl border border-border p-3.5">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            <Clock className="h-3.5 w-3.5 text-primary" /> Approx. Travel Time
                          </div>
                          <div className="mt-1 text-sm font-semibold text-foreground">
                            {selectedAttraction.travelTime}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* How to reach */}
                    {selectedAttraction.howToReach && (
                      <div>
                        <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          <Bus className="h-3.5 w-3.5 text-primary" /> How to Reach
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                          {selectedAttraction.howToReach}
                        </p>
                      </div>
                    )}

                    {/* Timings */}
                    {selectedAttraction.timings && (
                      <div>
                        <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          <Clock className="h-3.5 w-3.5 text-emerald-500" /> Timings & Admission
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                          {selectedAttraction.timings}
                        </p>
                      </div>
                    )}

                    {/* Travel tips */}
                    {selectedAttraction.tips && selectedAttraction.tips.length > 0 && (
                      <div>
                        <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          <Lightbulb className="h-3.5 w-3.5 text-accent-orange" /> Travel Tips
                        </h4>
                        <ul className="mt-2 space-y-1.5 pl-2 text-sm text-foreground/85">
                          {selectedAttraction.tips.map((t, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Google Maps Direct Button */}
                    <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          const query = selectedAttraction.mapsQuery || `${selectedAttraction.name}, ${destination.city || destination.name}, India`;
                          openInNewTab(mapsSearchUrl(query));
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-orange px-6 py-3.5 font-heading text-sm font-bold text-white shadow-lg shadow-accent-orange/20 transition-all hover:bg-accent-orange/90 hover:scale-105"
                      >
                        🗺️ View on Google Maps <ExternalLink className="h-4 w-4 opacity-90" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedAttraction(null)}
                        className="rounded-xl border border-input px-5 py-3 text-sm font-semibold text-foreground hover:bg-accent"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Travel information */}
            <section>
              <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-foreground">
                <Bus className="h-5 w-5 text-primary" /> Travel information
              </h2>
              <div className="mt-4 space-y-4 text-sm">
                <div className="rounded-xl border border-border p-4">
                  <div className="font-semibold text-foreground">Best time to visit</div>
                  <p className="mt-1 text-muted-foreground">{destination.best_time_to_visit || "Information unavailable"}</p>
                </div>
                <div className="rounded-xl border border-border p-4">
                  <div className="font-semibold text-foreground">How to reach</div>
                  <p className="mt-1 text-muted-foreground">{destination.how_to_reach || "Information unavailable"}</p>
                </div>
                <div className="rounded-xl border border-border p-4">
                  <div className="font-semibold text-foreground">Local transport</div>
                  <p className="mt-1 text-muted-foreground">{destination.local_transport || "Information unavailable"}</p>
                </div>
                {destination.travel_info && (
                  <div className="rounded-xl border border-border p-4">
                    <div className="font-semibold text-foreground">Getting around & costs</div>
                    <p className="mt-1 text-muted-foreground">{destination.travel_info}</p>
                  </div>
                )}
                {destination.travel_tips?.length ? (
                  <div className="rounded-xl border border-border p-4">
                    <div className="font-semibold text-foreground">Travel tips</div>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
                      {destination.travel_tips.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                ) : null}
              </div>
            </section>

            {/* Where to eat */}
            {restaurants?.length ? (
              <section>
                <h3 className="mb-4 font-heading text-xl font-bold text-foreground">Where to eat</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {restaurants.map((r) => (
                    <Link key={r.id} to="/restaurants/$slug" params={{ slug: r.slug }} className="flex items-center gap-4 rounded-xl border border-border p-3 transition-colors hover:bg-accent">
                      <SafeImage src={r.image} alt={r.name} className="h-16 w-16 rounded-lg object-cover" />
                      <div>
                        <div className="font-semibold text-foreground">{r.name}</div>
                        <div className="text-sm text-muted-foreground">{r.cuisine_type} • {r.price_range}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Location & route calculator */}
            <section>
              <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-foreground">
                <RouteIcon className="h-5 w-5 text-primary" /> Location & route
              </h2>
              <form onSubmit={calculateRoute} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                <input
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="From (your city)"
                  className="rounded-full border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-ring focus:ring-2"
                />
                <input
                  value={to || destination.name}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="To (destination)"
                  className="rounded-full border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-ring focus:ring-2"
                />
                <button
                  type="submit"
                  disabled={routeLoading}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
                >
                  {routeLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Navigation className="h-4 w-4" />}
                  Calculate route
                </button>
              </form>
              {routeError && <p className="mt-3 text-sm text-destructive">{routeError}</p>}
              {route && <div className="mt-5"><RouteMapCard route={route} /></div>}
            </section>
          </div>

          {/* Aside */}
          <aside className="space-y-6">
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
                <Ticket className="h-5 w-5 text-primary" /> Visit information
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {([
                  ["Best time to visit", destination.best_time_to_visit],
                  ["Average weather", destination.average_weather],
                  ["Temperature", destination.temperature_range],
                  ["Entry fee", destination.entry_fee],
                  ["Opening time", destination.opening_time],
                  ["Closing time", destination.closing_time],
                ] as Array<[string, string | null]>).map(([label, value]) => (
                  <li key={label}>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
                    <div className="text-foreground">{value || "Information unavailable"}</div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
                <Thermometer className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Timings and fees can change on festival days.
              </p>
            </div>

            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-foreground">Quick facts</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2 text-muted-foreground">
                  <Clock className="mt-0.5 h-4 w-4 text-primary" />
                  Best time: {destination.best_time_to_visit || "Information unavailable"}
                </li>
                <li className="flex items-start gap-2 text-muted-foreground">
                  <DollarSign className="mt-0.5 h-4 w-4 text-primary" />
                  Avg. daily cost: {destination.average_cost} {destination.currency}
                </li>
                <li className="flex items-start gap-2 text-muted-foreground">
                  <Globe className="mt-0.5 h-4 w-4 text-primary" />
                  Languages: {destination.languages?.join(", ") || "Information unavailable"}
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
                <ShieldAlert className="h-5 w-5 text-destructive" /> Essential & emergency info
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {EMERGENCY_LABELS.map(([key, label]) => (
                  <li key={key}>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
                    <div className="text-foreground">{emergency[key] || "Information unavailable"}</div>
                  </li>
                ))}
              </ul>
              {emergency['note'] && (
                <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {emergency['note']}
                </p>
              )}
            </div>

            {destination.tags?.length ? (
              <div className="rounded-2xl bg-card p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-foreground">Tags</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {destination.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">{tag}</span>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
