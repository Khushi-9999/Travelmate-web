import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SafeImage } from "@/components/SafeImage";
import { BLOG_GUIDES, FALLBACK_BLOGS, type BlogGuide } from "@/data/blogGuides";
import {
  ArrowLeft, Calendar, User, Clock, Tag, Loader2, FolderOpen,
  MapPin, Compass, ShieldAlert, CheckCircle2, XCircle, Bus,
  CalendarCheck, Ticket, AlertTriangle, Utensils, Lightbulb, Train, Navigation,
} from "lucide-react";

export const Route = createFileRoute("/blogs/$slug")({
  component: BlogDetailPage,
  head: ({ params }) => ({
    meta: [
      { title: "Travel Guide — Travel Mate" },
      { name: "description", content: "Read this detailed travel guide and itinerary on Travel Mate." },
      { property: "og:title", content: "Travel Guide — Travel Mate" },
      { property: "og:description", content: "Read this detailed travel guide and itinerary on Travel Mate." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `/blogs/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `/blogs/${params.slug}` }],
  }),
});

/** Formats a blog publish date safely; returns an empty string for null/invalid dates. */
function formatPublishedDate(value: string | null | undefined): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });
}

export function BlogDetailPage() {
  const { slug } = Route.useParams();

  const { data: blog, isLoading } = useQuery({
    queryKey: ["blog", slug],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("travel_blogs")
          .select("*")
          .eq("slug", slug)
          .maybeSingle();
        if (error || !data) {
          const fallback = FALLBACK_BLOGS.find((b) => b.slug === slug);
          return fallback ?? null;
        }
        return data;
      } catch {
        const fallback = FALLBACK_BLOGS.find((b) => b.slug === slug);
        return fallback ?? null;
      }
    },
  });

  const effectiveBlog = blog || FALLBACK_BLOGS.find((b) => b.slug === slug);

  if (isLoading && !effectiveBlog) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!effectiveBlog) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-background px-6 text-center">
        <h1 className="font-heading text-2xl font-bold text-foreground">Travel Guide Not Found</h1>
        <p className="text-sm text-muted-foreground">The requested story or guide could not be located.</p>
        <Link to="/blogs" className="rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground">
          Back to all blogs
        </Link>
      </div>
    );
  }

  const guide: BlogGuide | undefined = BLOG_GUIDES[effectiveBlog.slug];

  return (
    <article className="min-h-screen bg-background">
      {/* Hero Header */}
      <div className="relative h-[55vh] min-h-[380px]">
        <SafeImage src={effectiveBlog.cover_image} alt={effectiveBlog.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="container-tight text-white">
            <Link to="/blogs" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium hover:underline text-white/90">
              <ArrowLeft className="h-4 w-4" /> Back to all blogs
            </Link>
            <div className="mb-3 flex items-center gap-2">
              <span className="inline-block rounded-full bg-accent-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                {effectiveBlog.category}
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                Comprehensive Travel Guide
              </span>
            </div>
            <h1 className="font-heading text-3xl font-extrabold md:text-5xl lg:text-6xl text-white leading-tight">
              {effectiveBlog.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium text-white/90">
              <span className="flex items-center gap-1.5">
                <img src={effectiveBlog.author_avatar} alt={effectiveBlog.author_name} className="h-6 w-6 rounded-full object-cover ring-1 ring-white/40" />
                {effectiveBlog.author_name}
              </span>
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {formatPublishedDate(effectiveBlog.published_at)}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {effectiveBlog.read_time} min read</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-tight py-12">
        <div className="mx-auto max-w-4xl space-y-10">
          {/* Excerpt callout */}
          <div className="rounded-2xl border border-accent-orange/30 bg-accent-orange/5 p-6 shadow-sm">
            <p className="text-lg font-medium leading-relaxed text-foreground">
              {effectiveBlog.excerpt}
            </p>
          </div>

          {guide ? (
            <div className="space-y-10">
              {/* 1. Overview */}
              <section className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
                <h2 className="flex items-center gap-2.5 font-heading text-2xl font-bold text-foreground">
                  <Compass className="h-6 w-6 text-accent-orange" /> Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-foreground/90 md:text-lg">
                  {guide.overview}
                </p>
              </section>

              {/* 2. How to Reach & Nearest Stations / Airports */}
              <section className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
                <h2 className="flex items-center gap-2.5 font-heading text-2xl font-bold text-foreground">
                  <Bus className="h-6 w-6 text-primary" /> How to Reach & Connectivity
                </h2>
                <div className="mt-5 space-y-3">
                  <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Travel Options & Routes</div>
                  <ul className="space-y-2">
                    {guide.reach.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90 md:text-base">
                        <Navigation className="mt-1 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {guide.stations?.length ? (
                  <div className="mt-6 rounded-xl border border-border/80 bg-muted/40 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                      <Train className="h-4 w-4 text-primary" /> Nearest Railway Stations & Airports
                    </div>
                    <ul className="mt-3 space-y-1.5 pl-2">
                      {guide.stations.map((st, i) => (
                        <li key={i} className="text-sm text-foreground/85">
                          • {st}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {guide.travelTime?.length ? (
                  <div className="mt-4 rounded-xl border border-border/80 bg-muted/40 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                      <Clock className="h-4 w-4 text-accent-orange" /> Approximate Travel Time
                    </div>
                    <ul className="mt-3 space-y-1.5 pl-2">
                      {guide.travelTime.map((tt, i) => (
                        <li key={i} className="text-sm text-foreground/85">
                          • {tt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </section>

              {/* 3. Best Time to Visit & Timings */}
              <div className="grid gap-6 md:grid-cols-2">
                <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <CalendarCheck className="h-5 w-5 text-emerald-500" /> Best Time to Visit
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {guide.bestTime.map((bt, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{bt}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <Clock className="h-5 w-5 text-primary" /> Opening & Closing Timings
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {guide.timings.map((tm, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{tm}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* 4. Ticket Information & Entry Rules */}
              <div className="grid gap-6 md:grid-cols-2">
                <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <Ticket className="h-5 w-5 text-primary" /> Ticket Information
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {guide.tickets.map((tk, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{tk}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <ShieldAlert className="h-5 w-5 text-amber-500" /> Important Rules & Restrictions
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {guide.entryRules.map((er, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                        <span>{er}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* 5. Things to Carry & Things to Avoid */}
              <div className="grid gap-6 md:grid-cols-2">
                <section className="rounded-2xl border border-emerald-500/30 bg-emerald-50/50 p-6 shadow-sm dark:bg-emerald-950/20">
                  <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" /> Things to Carry
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {guide.carry.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/90">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-rose-500/30 bg-rose-50/50 p-6 shadow-sm dark:bg-rose-950/20">
                  <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-rose-700 dark:text-rose-400">
                    <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" /> Things to Avoid
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {guide.avoid.map((a, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/90">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* 6. Safety Tips & Local Transportation */}
              <div className="grid gap-6 md:grid-cols-2">
                <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <ShieldAlert className="h-5 w-5 text-blue-500" /> Safety Tips
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {guide.safety.map((sf, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>{sf}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <Bus className="h-5 w-5 text-primary" /> Local Transportation
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {guide.localTransport.map((lt, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{lt}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* 7. Nearby Attractions */}
              {guide.nearby?.length ? (
                <section className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
                  <h2 className="flex items-center gap-2.5 font-heading text-2xl font-bold text-foreground">
                    <MapPin className="h-6 w-6 text-accent-orange" /> Nearby Attractions & Extensions
                  </h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {guide.nearby.map((nb, i) => (
                      <div key={i} className="rounded-xl border border-border/80 bg-background p-4 text-sm font-medium text-foreground flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-orange" />
                        <span>{nb}</span>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {/* 8. Food & Local Experience */}
              {guide.food?.length ? (
                <section className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
                  <h2 className="flex items-center gap-2.5 font-heading text-2xl font-bold text-foreground">
                    <Utensils className="h-6 w-6 text-primary" /> Food & Local Specialties
                  </h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {guide.food.map((fd, i) => (
                      <div key={i} className="rounded-xl border border-border/80 bg-background p-4 text-sm font-medium text-foreground flex items-start gap-2.5">
                        <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{fd}</span>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {/* 9. Useful Tips for Saving Time & Avoiding Mistakes */}
              <section className="rounded-2xl border border-accent-orange/30 bg-accent-orange/5 p-6 md:p-8 shadow-sm">
                <h2 className="flex items-center gap-2.5 font-heading text-2xl font-bold text-foreground">
                  <Lightbulb className="h-6 w-6 text-accent-orange" /> Time-Saving Tips & Useful Travel Advice
                </h2>
                <div className="mt-5 space-y-3">
                  {guide.tips.map((tp, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm leading-relaxed text-foreground md:text-base">
                      <Lightbulb className="mt-1 h-4 w-4 shrink-0 text-accent-orange" />
                      <span>{tp}</span>
                    </div>
                  ))}
                </div>

                {guide.mistakes?.length ? (
                  <div className="mt-6 border-t border-accent-orange/20 pt-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                      Common Mistakes to Avoid
                    </div>
                    <ul className="mt-3 space-y-2">
                      {guide.mistakes.map((ms, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                          <span>{ms}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </section>
            </div>
          ) : (
            <div className="prose prose-lg max-w-none text-foreground/90">
              {(effectiveBlog.content || "").split("\n\n").filter(Boolean).map((paragraph, idx) => (
                <p key={idx} className="mb-6 leading-relaxed text-base md:text-lg">{paragraph}</p>
              ))}
            </div>
          )}

          {/* Tags */}
          {effectiveBlog.tags?.length ? (
            <div className="flex flex-wrap items-center gap-2 border-t border-border pt-8">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-2">Tags:</span>
              {effectiveBlog.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-accent-foreground">
                  <Tag className="h-3 w-3" /> {tag}
                </span>
              ))}
            </div>
          ) : null}

          {/* Back button */}
          <div className="pt-4">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 rounded-full bg-accent-orange px-6 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-105"
            >
              <FolderOpen className="h-4 w-4" /> Explore All Travel Blogs & Guides
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
