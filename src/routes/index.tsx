import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SafeImage } from "@/components/SafeImage";
import { FALLBACK_BLOGS } from "@/data/blogGuides";
import { MapPin, ArrowRight, Star, Heart, Compass, Utensils, Bed, Binoculars, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Travel Mate — Discover Your Next Adventure" },
      { name: "description", content: "Explore curated destinations, hotels, restaurants, and attractions around India. Plan your perfect trip with Travel Mate." },
      { property: "og:title", content: "Travel Mate — Discover Your Next Adventure" },
      { property: "og:description", content: "Explore curated destinations, hotels, restaurants, and attractions around India. Plan your perfect trip with Travel Mate." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const FEATURED_DESTINATIONS_FALLBACK = [
  {
    id: "dest-1",
    slug: "taj-mahal-agra",
    name: "Taj Mahal, Agra",
    country: "India",
    hero_image: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Taj_Mahal_%28Edited%29.jpeg",
    rating: 4.9,
    review_count: 14200,
  },
  {
    id: "dest-2",
    slug: "varanasi",
    name: "Varanasi",
    country: "India",
    hero_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1280px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg",
    rating: 4.8,
    review_count: 9800,
  },
  {
    id: "dest-3",
    slug: "jaipur",
    name: "Jaipur",
    country: "India",
    hero_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
    rating: 4.8,
    review_count: 11200,
  },
  {
    id: "dest-4",
    slug: "udaipur",
    name: "Udaipur",
    country: "India",
    hero_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Lake_Pichola%2C_Udaipur.jpg/1280px-Lake_Pichola%2C_Udaipur.jpg",
    rating: 4.9,
    review_count: 8500,
  },
];

function HomePage() {
  const { data: dbDestinations } = useQuery({
    queryKey: ["featured-destinations"],
    queryFn: async () => {
      try {
        const { data, error } = await supabase.from("destinations").select("*").eq("featured", true).limit(4);
        if (error || !data || data.length === 0) return FEATURED_DESTINATIONS_FALLBACK;
        return data;
      } catch {
        return FEATURED_DESTINATIONS_FALLBACK;
      }
    },
  });

  const { data: dbBlogs } = useQuery({
    queryKey: ["featured-blogs"],
    queryFn: async () => {
      try {
        const { data, error } = await supabase.from("travel_blogs").select("*").eq("featured", true).limit(3);
        if (error || !data || data.length === 0) return FALLBACK_BLOGS.slice(0, 3);
        return data;
      } catch {
        return FALLBACK_BLOGS.slice(0, 3);
      }
    },
  });

  const destinations = (dbDestinations && dbDestinations.length > 0) ? dbDestinations : FEATURED_DESTINATIONS_FALLBACK;
  const blogs = (dbBlogs && dbBlogs.length > 0) ? dbBlogs : FALLBACK_BLOGS.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80"
            alt="Travel landscape"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container-tight relative z-10 flex min-h-[70vh] flex-col items-start justify-center py-20">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent-orange/20 px-4 py-1.5 text-sm font-semibold text-accent-orange">
            <Sparkles className="h-4 w-4" />
            Explore India with confidence
          </span>
          <h1 className="font-heading text-5xl font-extrabold leading-tight md:text-7xl lg:text-8xl">
            Find your next <br />
            <span className="text-accent-orange">unforgettable</span> journey
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-secondary-foreground/80 md:text-xl">
            Curated destinations, hand-picked hotels, local food guides, and AI-powered itineraries — all in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-full bg-accent-orange px-6 py-3 font-semibold text-white shadow-lg shadow-accent-orange/20 transition-transform hover:scale-105"
            >
              <Compass className="h-5 w-5" />
              Explore destinations
            </Link>
            <Link
              to="/ai-planner"
              className="inline-flex items-center gap-2 rounded-full border-2 border-secondary-foreground/30 bg-transparent px-6 py-3 font-semibold text-secondary-foreground transition-colors hover:bg-secondary-foreground/10"
            >
              <Sparkles className="h-5 w-5" />
              Plan with AI
            </Link>
          </div>
        </div>
      </section>

      {/* Featured destinations */}
      <section className="section-padding bg-background">
        <div className="container-tight">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="font-heading text-3xl font-bold text-foreground md:text-5xl">Featured destinations</h2>
              <p className="mt-2 text-muted-foreground">Hand-picked places that belong on your bucket list.</p>
            </div>
            <Link to="/destinations" className="hidden items-center gap-1 font-medium text-primary hover:underline md:inline-flex">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((d) => (
              <Link key={d.id} to="/destinations/$slug" params={{ slug: d.slug }} className="group relative overflow-hidden rounded-2xl bg-card shadow-sm transition-transform hover:-translate-y-1">
                <div className="aspect-[4/5] overflow-hidden">
                  <SafeImage src={d.hero_image} alt={d.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 text-white">
                  <div className="mb-1 flex items-center gap-1 text-xs font-medium">
                    <MapPin className="h-3 w-3" />
                    {d.country}
                  </div>
                  <h3 className="font-heading text-xl font-bold">{d.name}</h3>
                  <div className="mt-1 flex items-center gap-1 text-sm">
                    <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    {d.rating} ({d.review_count} reviews)
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-muted/40">
        <div className="container-tight">
          <h2 className="mb-12 text-center font-heading text-3xl font-bold text-foreground md:text-5xl">
            Plan every part of your trip
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Bed, title: "Hotels", desc: "Hand-picked stays from boutique to luxury.", to: "/destinations" },
              { icon: Utensils, title: "Restaurants & Food", desc: "Authentic local flavors and signature dishes.", to: "/destinations" },
              { icon: Binoculars, title: "Attractions", desc: "Iconic landmarks and hidden gems.", to: "/destinations" },
              { icon: Heart, title: "Wishlist", desc: "Save your favorites and plan later.", to: "/wishlist" },
            ].map((item) => (
              <Link key={item.title} to={item.to} className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-accent-orange/40">
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured blogs */}
      <section className="section-padding bg-background">
        <div className="container-tight">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="font-heading text-3xl font-bold text-foreground md:text-5xl">Travel inspiration</h2>
              <p className="mt-2 text-muted-foreground">Stories, guides, and itineraries from fellow travelers.</p>
            </div>
            <Link to="/blogs" className="hidden items-center gap-1 font-medium text-primary hover:underline md:inline-flex">
              Read all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {blogs.map((b) => (
              <Link key={b.id} to="/blogs/$slug" params={{ slug: b.slug }} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-transform hover:-translate-y-1 hover:border-accent-orange/40">
                <div className="aspect-video overflow-hidden">
                  <SafeImage src={b.cover_image} alt={b.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent-orange">{b.category}</span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-foreground group-hover:text-accent-orange transition-colors">{b.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground line-clamp-3">{b.excerpt}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground border-t border-border/60 pt-3">
                    <SafeImage src={b.author_avatar} alt={b.author_name} className="h-6 w-6 rounded-full object-cover" />
                    <span className="font-medium text-foreground">{b.author_name}</span>
                    <span>•</span>
                    <span>{b.read_time} min read</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-cool py-20 text-primary-foreground">
        <div className="container-tight text-center">
          <h2 className="font-heading text-3xl font-bold md:text-5xl">Ready to plan your dream trip?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
            Let our AI planner build a personalized itinerary based on your destination, budget, and travel style.
          </p>
          <Link
            to="/ai-planner"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-primary shadow-lg transition-transform hover:scale-105"
          >
            <Sparkles className="h-5 w-5" />
            Start planning
          </Link>
        </div>
      </section>
    </div>
  );
}
