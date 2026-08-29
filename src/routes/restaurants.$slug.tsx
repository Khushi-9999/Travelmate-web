import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Star, MapPin, Clock, Phone, Globe, Utensils, Heart, Leaf } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/restaurants/$slug")({
  component: RestaurantDetailPage,
  head: ({ params }) => ({
    meta: [
      { title: "Restaurant — Travel Mate" },
      { name: "description", content: "View restaurant details on Travel Mate." },
      { property: "og:title", content: "Restaurant — Travel Mate" },
      { property: "og:description", content: "View restaurant details on Travel Mate." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `/restaurants/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `/restaurants/${params.slug}` }],
  }),
});

function RestaurantDetailPage() {
  const { slug } = Route.useParams();
  const { user } = useAuth();

  const { data: restaurant } = useQuery({
    queryKey: ["restaurant", slug],
    queryFn: async () => {
      const { data } = await supabase.from("restaurants").select("*, destinations:destination_id (name, slug)").eq("slug", slug).single();
      return data;
    },
  });

  if (!restaurant) return notFound();

  const destination = (restaurant as unknown as Record<string, unknown>)['destinations'] as { name: string; slug: string } | null;
  const hours = (restaurant.opening_hours as Record<string, string>) || {};

  const addToWishlist = async () => {
    if (!user) return;
    await supabase.from("wishlists").insert({ entity_type: "restaurant", entity_id: restaurant.id });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[55vh] min-h-[350px]">
        <img src={restaurant.image || ""} alt={restaurant.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="container-tight text-white">
            <Link to="/destinations" className="mb-4 inline-flex items-center gap-1 text-sm font-medium hover:underline">
              <ArrowLeft className="h-4 w-4" /> Destinations
            </Link>
            <span className="mb-3 inline-block rounded-full bg-accent-orange/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              {restaurant.cuisine_type}
            </span>
            <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl">{restaurant.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {restaurant.address}</span>
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {restaurant.rating}</span>
              <span className="flex items-center gap-1">{restaurant.price_range}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-tight py-12">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="font-heading text-2xl font-bold text-foreground">About the restaurant</h2>
              <p className="mt-4 text-lg leading-relaxed text-foreground/80">{restaurant.description}</p>
            </section>

            <section>
              <h3 className="mb-4 font-heading text-xl font-bold text-foreground">Dietary options</h3>
              <div className="flex flex-wrap gap-3">
                {restaurant.dietary_options?.map((opt) => (
                  <span key={opt} className="inline-flex items-center gap-1.5 rounded-full bg-accent-green/10 px-3 py-1.5 text-sm font-medium text-accent-green">
                    <Leaf className="h-4 w-4" /> {opt}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-foreground">Practical info</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {Object.entries(hours).map(([label, time]) => (
                  <li key={label} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground capitalize"><Clock className="h-4 w-4 text-primary" /> {label}</span>
                    <span>{time}</span>
                  </li>
                ))}
                <li className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground"><Phone className="h-4 w-4 text-primary" /> Phone</span>
                  <span>{restaurant.phone}</span>
                </li>
              </ul>
              <div className="mt-6 flex flex-col gap-3">
                <a href={restaurant.website || "#"} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
                  <Globe className="h-4 w-4" /> Visit website
                </a>
                {user && (
                  <button onClick={addToWishlist} className="inline-flex items-center justify-center gap-2 rounded-xl border border-input bg-background px-4 py-3 font-semibold text-foreground hover:bg-accent">
                    <Heart className="h-4 w-4" /> Save to wishlist
                  </button>
                )}
              </div>
              {destination && (
                <p className="mt-4 text-sm text-muted-foreground">
                  In <Link to="/destinations/$slug" params={{ slug: destination.slug }} className="text-primary hover:underline">{destination.name}</Link>
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
