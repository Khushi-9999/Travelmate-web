import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Heart, MapPin, Trash2, Star, Bed, Utensils, Binoculars } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/wishlist")({
  component: WishlistPage,
  head: () => ({
    meta: [
      { title: "Wishlist — Travel Mate" },
      { name: "description", content: "Your saved destinations, hotels, restaurants, and attractions." },
      { property: "og:title", content: "Wishlist — Travel Mate" },
      { property: "og:description", content: "Your saved destinations, hotels, restaurants, and attractions." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/wishlist" },
    ],
    links: [{ rel: "canonical", href: "/wishlist" }],
  }),
});

function WishlistPage() {
  const { data: wishlist, refetch } = useQuery({
    queryKey: ["wishlist"],
    queryFn: async () => {
      const { data } = await supabase.from("wishlists").select("*, destinations:entity_id (id, name, slug, country, hero_image, rating, review_count), hotels:entity_id (id, name, slug, image, rating, review_count), restaurants:entity_id (id, name, slug, image, rating, review_count), attractions:entity_id (id, name, slug, image, rating, review_count)");
      return data ?? [];
    },
  });

  const remove = async (id: string) => {
    await supabase.from("wishlists").delete().eq("id", id);
    refetch();
  };

  const items = wishlist?.map((w) => {
    const detail = (w as unknown as Record<string, unknown>)[w.entity_type + "s"] as Record<string, unknown> | null;
    return { ...w, detail };
  });

  const pathFor = (type: string) => {
    switch (type) {
      case "destination": return "/destinations/$slug";
      case "hotel": return "/hotels/$slug";
      case "restaurant": return "/restaurants/$slug";
      case "attraction": return "/attractions/$slug";
      default: return "/";
    }
  };

  const iconFor = (type: string) => {
    switch (type) {
      case "destination": return MapPin;
      case "hotel": return Bed;
      case "restaurant": return Utensils;
      case "attraction": return Binoculars;
      default: return Heart;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-secondary py-12 text-secondary-foreground">
        <div className="container-tight">
          <h1 className="font-heading text-4xl font-bold md:text-5xl">Wishlist</h1>
          <p className="mt-2 text-secondary-foreground/80">Your saved places, all in one spot.</p>
        </div>
      </div>

      <div className="container-tight py-12">
        {items?.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-border p-12 text-center">
            <Heart className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <h2 className="font-heading text-xl font-bold text-foreground">Your wishlist is empty</h2>
            <p className="mt-2 text-muted-foreground">Start exploring destinations and save your favorites.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items?.map((w) => {
              const Icon = iconFor(w.entity_type);
              const item = w.detail as { id: string; name: string; slug: string; image?: string; hero_image?: string; rating?: number; review_count?: number; country?: string } | null;
              if (!item) return null;
              return (
                <div key={w.id} className="group overflow-hidden rounded-2xl bg-card shadow-sm">
                  <Link to={pathFor(w.entity_type)} params={{ slug: item.slug }}>
                    <div className="aspect-video overflow-hidden">
                      <img src={item.image || item.hero_image || ""} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  </Link>
                  <div className="p-5">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-1 text-xs font-medium capitalize text-accent-foreground">
                        <Icon className="h-3 w-3" /> {w.entity_type}
                      </span>
                      {item.country && <span className="text-xs text-muted-foreground">{item.country}</span>}
                    </div>
                    <Link to={pathFor(w.entity_type)} params={{ slug: item.slug }} className="font-heading text-lg font-bold text-foreground hover:text-primary">
                      {item.name}
                    </Link>
                    <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {item.rating} ({item.review_count} reviews)
                    </div>
                    <button
                      onClick={() => remove(w.id)}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-destructive hover:underline"
                    >
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
