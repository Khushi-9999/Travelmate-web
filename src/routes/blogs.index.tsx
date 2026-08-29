import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, Clock, BookOpen, Sparkles } from "lucide-react";
import { FALLBACK_BLOGS } from "@/data/blogGuides";

export const Route = createFileRoute("/blogs/")({
  component: BlogsPage,
  head: () => ({
    meta: [
      { title: "Travel Blogs & Guides — Travel Mate" },
      { name: "description", content: "Read comprehensive travel guides, route itineraries, and practical tips from explorers across India." },
      { property: "og:title", content: "Travel Blogs & Guides — Travel Mate" },
      { property: "og:description", content: "Read comprehensive travel guides, route itineraries, and practical tips from explorers across India." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/blogs" },
    ],
    links: [{ rel: "canonical", href: "/blogs" }],
  }),
});

function BlogsPage() {
  const { data: dbBlogs } = useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("travel_blogs")
          .select("*")
          .order("published_at", { ascending: false });
        if (error || !data || data.length === 0) return FALLBACK_BLOGS;
        return data;
      } catch {
        return FALLBACK_BLOGS;
      }
    },
  });

  const blogs = (() => {
    // Use DB rows when available, and append any fallback blogs that are not in
    // the DB yet so every published guide gets its own clickable card.
    const db = dbBlogs && dbBlogs.length > 0 ? dbBlogs : [];
    const dbSlugs = new Set(db.map((b) => b.slug));
    const missingFallbacks = FALLBACK_BLOGS.filter((b) => !dbSlugs.has(b.slug));
    return [...db, ...missingFallbacks];
  })();

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-secondary py-16 text-secondary-foreground">
        <div className="container-tight">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-orange/20 px-3.5 py-1 text-xs font-semibold text-accent-orange">
            <Sparkles className="h-3.5 w-3.5" />
            Curated Travel Guides & Stories
          </div>
          <h1 className="mt-3 font-heading text-4xl font-bold md:text-6xl">Travel Blogs & Guides</h1>
          <p className="mt-4 max-w-2xl text-lg text-secondary-foreground/80">
            Real stories, step-by-step itineraries, timings, safety rules, and local food guides written for travellers.
          </p>
        </div>
      </div>

      <div className="container-tight py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((b) => (
            <Link
              key={b.slug}
              to="/blogs/$slug"
              params={{ slug: b.slug }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-accent-orange/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={b.cover_image || ""}
                  alt={b.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/65 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  {b.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-accent-orange">
                  {b.title}
                </h3>
                <p className="mt-3 flex-1 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  {b.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <img
                      src={b.author_avatar || ""}
                      alt={b.author_name}
                      className="h-6 w-6 rounded-full object-cover ring-1 ring-border"
                    />
                    <span className="font-medium text-foreground/90">{b.author_name}</span>
                  </div>
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="h-3.5 w-3.5 text-accent-orange" /> {b.read_time} min read
                  </span>
                </div>

                {/* Entire card links to this blog's own full guide page at /blogs/$slug */}
                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-accent-orange group-hover:underline">
                  <BookOpen className="h-3.5 w-3.5" /> Read complete travel guide <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
