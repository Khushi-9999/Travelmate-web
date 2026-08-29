import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { MapPin, Star, Search } from "lucide-react";
import { useState } from "react";

import { SafeImage } from "@/components/SafeImage";

export const Route = createFileRoute("/destinations/")({
  component: DestinationsPage,
  head: () => ({
    meta: [
      { title: "Destinations — Travel Mate" },
      { name: "description", content: "Browse curated travel destinations around the world. Find hotels, restaurants, and attractions for your next trip." },
      { property: "og:title", content: "Destinations — Travel Mate" },
      { property: "og:description", content: "Browse curated travel destinations around the world. Find hotels, restaurants, and attractions for your next trip." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/destinations" },
    ],
    links: [{ rel: "canonical", href: "/destinations" }],
  }),
});

function DestinationsPage() {
  const [search, setSearch] = useState("");

  const { data: destinations } = useQuery({
    queryKey: ["destinations"],
    queryFn: async () => {
      const { data } = await supabase.from("destinations").select("*").order("featured", { ascending: false });
      return data ?? [];
    },
  });

  const filtered = destinations?.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.country.toLowerCase().includes(search.toLowerCase()) ||
    d.tags?.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-secondary py-16 text-secondary-foreground">
        <div className="container-tight">
          <h1 className="font-heading text-4xl font-bold md:text-6xl">Destinations</h1>
          <p className="mt-4 max-w-2xl text-lg text-secondary-foreground/80">
            Discover places that inspire — from ancient cities to tropical islands.
          </p>
        </div>
      </div>

      <div className="container-tight py-10">
        <div className="relative mb-10 max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by place, country, or tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-input bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none ring-ring focus:ring-2"
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered?.map((d) => (
            <Link key={d.id} to="/destinations/$slug" params={{ slug: d.slug }} className="group overflow-hidden rounded-2xl bg-card shadow-sm transition-transform hover:-translate-y-1">
              <div className="aspect-[16/10] overflow-hidden">
                <SafeImage src={d.hero_image} alt={d.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="mb-1 flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {d.country}
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground">{d.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{d.short_description}</p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {d.rating} <span className="text-muted-foreground">({d.review_count} reviews)</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
