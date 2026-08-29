import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Star, MapPin, Wifi, Car, Dumbbell, Coffee, Waves, Phone, Globe, Check, Heart } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/hotels/$slug")({
  component: HotelDetailPage,
  head: ({ params }) => ({
    meta: [
      { title: "Hotel — Travel Mate" },
      { name: "description", content: "View hotel details on Travel Mate." },
      { property: "og:title", content: "Hotel — Travel Mate" },
      { property: "og:description", content: "View hotel details on Travel Mate." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `/hotels/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `/hotels/${params.slug}` }],
  }),
});

const iconMap: Record<string, React.ElementType> = {
  WiFi: Wifi, Parking: Car, Gym: Dumbbell, Pool: Waves, Spa: Waves, Restaurant: Coffee,
  Bar: Coffee, Concierge: Check, "Room Service": Check, Garden: Check, Beach: Waves,
  Marina: Waves, Butler: Check, Hammam: Waves,
};

function HotelDetailPage() {
  const { slug } = Route.useParams();
  const { user } = useAuth();

  const { data: hotel } = useQuery({
    queryKey: ["hotel", slug],
    queryFn: async () => {
      const { data } = await supabase.from("hotels").select("*, destinations:destination_id (name, slug)").eq("slug", slug).single();
      return data;
    },
  });

  if (!hotel) return notFound();

  const destination = (hotel as unknown as Record<string, unknown>)['destinations'] as { name: string; slug: string } | null;

  const addToWishlist = async () => {
    if (!user) return;
    await supabase.from("wishlists").insert({ entity_type: "hotel", entity_id: hotel.id }).select();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[55vh] min-h-[350px]">
        <img src={hotel.image || ""} alt={hotel.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="container-tight text-white">
            <Link to="/destinations" className="mb-4 inline-flex items-center gap-1 text-sm font-medium hover:underline">
              <ArrowLeft className="h-4 w-4" /> Destinations
            </Link>
            <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl">{hotel.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {hotel.address}</span>
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {hotel.rating}</span>
              <span className="flex items-center gap-1">{hotel.price_per_night} {hotel.currency}/night</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-tight py-12">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="font-heading text-2xl font-bold text-foreground">About the hotel</h2>
              <p className="mt-4 text-lg leading-relaxed text-foreground/80">{hotel.description}</p>
            </section>

            <section>
              <h3 className="mb-4 font-heading text-xl font-bold text-foreground">Amenities</h3>
              <div className="flex flex-wrap gap-3">
                {hotel.amenities?.map((a) => {
                  const Icon = iconMap[a] || Check;
                  return (
                    <span key={a} className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground">
                      <Icon className="h-4 w-4" /> {a}
                    </span>
                  );
                })}
              </div>
            </section>

            <section>
              <h3 className="mb-4 font-heading text-xl font-bold text-foreground">Gallery</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {hotel.images?.map((img, i) => (
                  <img key={i} src={img} alt={`${hotel.name} ${i + 1}`} className="h-56 w-full rounded-2xl object-cover" />
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-foreground">Book this hotel</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Check-in</span> <span>{hotel.check_in}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Check-out</span> <span>{hotel.check_out}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Phone</span> <span>{hotel.phone}</span></div>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <a href={hotel.website || "#"} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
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
                  Located in <Link to="/destinations/$slug" params={{ slug: destination.slug }} className="text-primary hover:underline">{destination.name}</Link>
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
