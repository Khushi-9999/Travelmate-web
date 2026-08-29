import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Star, MapPin, Clock, Accessibility, Heart, Ticket, Bus, Sparkles, ExternalLink, Lightbulb } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { notFound } from "@tanstack/react-router";
import { getAttractionDetails } from "@/data/nearbyAttractions";
import { mapsSearchUrl, openInNewTab } from "@/lib/maps";

export const Route = createFileRoute("/attractions/$slug")({
  component: AttractionDetailPage,
  head: ({ params }) => ({
    meta: [
      { title: "Attraction — Travel Mate" },
      { name: "description", content: "View attraction details, timings, and map directions on Travel Mate." },
      { property: "og:title", content: "Attraction — Travel Mate" },
      { property: "og:description", content: "View attraction details, timings, and map directions on Travel Mate." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `/attractions/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `/attractions/${params.slug}` }],
  }),
});

function AttractionDetailPage() {
  const { slug } = Route.useParams();
  const { user } = useAuth();

  const { data: attraction, isLoading } = useQuery({
    queryKey: ["attraction", slug],
    queryFn: async () => {
      const { data } = await supabase
        .from("attractions")
        .select("*, destinations:destination_id (name, slug, city, state)")
        .eq("slug", slug)
        .maybeSingle();
      return data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!attraction) return notFound();

  const destination = (attraction as unknown as Record<string, unknown>)['destinations'] as { name: string; slug: string; city: string; state: string } | null;
  const hours = (attraction.opening_hours as Record<string, string>) || {};

  const details = getAttractionDetails(
    {
      name: attraction.name,
      description: attraction.description,
      short_description: attraction.short_description,
      image: attraction.image,
      address: attraction.address,
    },
    destination ?? undefined
  );

  const addToWishlist = async () => {
    if (!user) return;
    await supabase.from("wishlists").insert({ entity_type: "attraction", entity_id: attraction.id });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[55vh] min-h-[350px]">
        <img src={attraction.image || details.image || ""} alt={attraction.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="container-tight text-white">
            <Link to="/destinations" className="mb-4 inline-flex items-center gap-1 text-sm font-medium hover:underline text-white/90">
              <ArrowLeft className="h-4 w-4" /> Destinations
            </Link>
            <div className="mb-3">
              <span className="inline-block rounded-full bg-accent-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                {attraction.category || "Local Attraction"}
              </span>
            </div>
            <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl text-white">{attraction.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium text-white/90">
              {attraction.address && (
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {attraction.address}</span>
              )}
              {attraction.rating && (
                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {attraction.rating}</span>
              )}
              {attraction.duration && (
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> Duration: {attraction.duration}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container-tight py-12">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="font-heading text-2xl font-bold text-foreground">About this attraction</h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90 md:text-lg">
                {details.description || attraction.description}
              </p>

              {details.why && (
                <div className="mt-6 rounded-xl border border-border/80 bg-muted/40 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                    <Sparkles className="h-4 w-4" /> Why Visit
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                    {details.why}
                  </p>
                </div>
              )}

              {details.howToReach && (
                <div className="mt-6">
                  <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
                    <Bus className="h-5 w-5 text-primary" /> How to Reach
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    {details.howToReach}
                  </p>
                </div>
              )}

              {details.tips && details.tips.length > 0 && (
                <div className="mt-6">
                  <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
                    <Lightbulb className="h-5 w-5 text-accent-orange" /> Visitor Tips
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-foreground/85">
                    {details.tips.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    const query = details.mapsQuery || `${attraction.name}, ${destination?.city || ""}, India`;
                    openInNewTab(mapsSearchUrl(query));
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-orange px-6 py-3.5 font-heading text-sm font-bold text-white shadow-lg shadow-accent-orange/20 transition-transform hover:scale-105"
                >
                  🗺️ View on Google Maps <ExternalLink className="h-4 w-4 opacity-90" />
                </button>
              </div>
            </section>

            {attraction.images?.length ? (
              <section>
                <h3 className="mb-4 font-heading text-xl font-bold text-foreground">Photo Gallery</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {attraction.images.map((img, i) => (
                    <img key={i} src={img} alt={`${attraction.name} ${i + 1}`} className="h-56 w-full rounded-2xl object-cover" />
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-foreground">Visit Information</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {hours['open'] && (
                  <li className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4 text-primary" /> Hours</span>
                    <span>{hours['open']} - {hours['close']}</span>
                  </li>
                )}
                <li className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground"><Ticket className="h-4 w-4 text-primary" /> Ticket</span>
                  <span>{attraction.ticket_price === 0 ? "Free entry" : `${attraction.ticket_price} ${attraction.currency}`}</span>
                </li>
                {attraction.accessibility?.length ? (
                  <li className="flex items-start gap-2 text-muted-foreground">
                    <Accessibility className="h-4 w-4 text-primary" />
                    <span>{attraction.accessibility.join(", ")}</span>
                  </li>
                ) : null}
              </ul>

              <div className="mt-6 flex flex-col gap-3">
                {user && (
                  <button onClick={addToWishlist} className="inline-flex items-center justify-center gap-2 rounded-xl border border-input bg-background px-4 py-3 font-semibold text-foreground hover:bg-accent">
                    <Heart className="h-4 w-4 text-accent-orange" /> Save to Wishlist
                  </button>
                )}
              </div>

              {destination && (
                <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                  Located in <Link to="/destinations/$slug" params={{ slug: destination.slug }} className="font-semibold text-primary hover:underline">{destination.name}</Link>
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
