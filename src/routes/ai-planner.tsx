import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, MapPin, Calendar, Users, Wallet, Loader2, Navigation, Bus, IndianRupee } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { estimateTrip, type TripEstimate } from "@/lib/trip.functions";
import { RouteMapCard } from "@/components/RouteMapCard";
import type { Json } from "@/integrations/supabase/types";

export const Route = createFileRoute("/ai-planner")({
  component: AIPlannerPage,
  head: () => ({
    meta: [
      { title: "AI Travel Planner — Travel Mate" },
      { name: "description", content: "Plan Indian trips with an AI itinerary, route distance and a full trip cost breakdown." },
      { property: "og:title", content: "AI Travel Planner — Travel Mate" },
      { property: "og:description", content: "Plan Indian trips with an AI itinerary, route distance and a full trip cost breakdown." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/ai-planner" },
    ],
    links: [{ rel: "canonical", href: "/ai-planner" }],
  }),
});

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function AIPlannerPage() {
  const { isAuthenticated } = useAuth();
  const runEstimate = useServerFn(estimateTrip);

  const [form, setForm] = useState({
    origin: "",
    destination: "",
    duration: 3,
    travelers: 2,
    transport: "train",
    dailyBudget: 2000,
    style: "balanced",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [estimate, setEstimate] = useState<TripEstimate | null>(null);
  const [itinerary, setItinerary] = useState<{
    destination: string;
    duration_days: number;
    budget_level: string;
    travel_style: string;
    travelers: number;
    itinerary: unknown;
  } | null>(null);
  const [saved, setSaved] = useState(false);

  const generate = async () => {
    setLoading(true);
    setError(null);
    setSaved(false);
    try {
      const result = await runEstimate({
        data: {
          from: form.origin,
          to: form.destination,
          people: form.travelers,
          days: form.duration,
          transportMode: form.transport,
          dailyBudget: form.dailyBudget,
        },
      });
      setEstimate(result);

      const days = Array.from({ length: form.duration }, (_, i) => ({
        day: i + 1,
        title: `Day ${i + 1} in ${form.destination}`,
        activities: [
          {
            time: "09:00",
            activity:
              i === 0
                ? `Arrive in ${form.destination} from ${form.origin} by ${form.transport} and check in`
                : "Explore a local landmark or historic district",
          },
          { time: "12:30", activity: "Lunch at a recommended local restaurant" },
          {
            time: "15:00",
            activity: form.style === "relaxing" ? "Relax at a scenic spot or spa" : "Visit a top-rated attraction or museum",
          },
          { time: "19:00", activity: "Dinner featuring regional cuisine" },
        ],
      }));

      setItinerary({
        destination: form.destination,
        duration_days: form.duration,
        budget_level: form.dailyBudget >= 5000 ? "luxury" : form.dailyBudget >= 2000 ? "moderate" : "budget",
        travel_style: form.style,
        travelers: form.travelers,
        itinerary: days,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong while planning your trip.");
      setEstimate(null);
      setItinerary(null);
    } finally {
      setLoading(false);
    }
  };

  const saveItinerary = async () => {
    if (!isAuthenticated || !itinerary) return;
    const { error: saveError } = await supabase.from("ai_plans").insert({
      destination: itinerary.destination,
      duration_days: itinerary.duration_days,
      budget_level: itinerary.budget_level,
      travel_style: itinerary.travel_style,
      travelers: itinerary.travelers,
      itinerary: { days: itinerary.itinerary, estimate } as unknown as Json,
    });
    if (saveError) setError(saveError.message);
    else setSaved(true);
  };

  const inputClass =
    "w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-foreground outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary to-accent-orange py-16 text-primary-foreground">
        <div className="container-tight">
          <h1 className="font-heading text-4xl font-bold md:text-6xl">AI Travel Planner</h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90">
            Tell us where you are starting from, where you want to go and your daily budget. We will build a day-by-day
            plan, the route distance and a full cost estimate.
          </p>
        </div>
      </div>

      <div className="container-tight py-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">Starting location</label>
                <div className="relative">
                  <Navigation className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={form.origin}
                    onChange={(e) => setForm({ ...form, origin: e.target.value })}
                    placeholder="e.g. Kanpur"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={form.destination}
                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    placeholder="e.g. Delhi, Varanasi, Jaipur"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">Duration (days)</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: parseInt(e.target.value) || 1 })}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">Number of people</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={form.travelers}
                    onChange={(e) => setForm({ ...form, travelers: parseInt(e.target.value) || 1 })}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">Travel option</label>
                <div className="relative">
                  <Bus className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <select
                    value={form.transport}
                    onChange={(e) => setForm({ ...form, transport: e.target.value })}
                    className={inputClass}
                  >
                    <option value="train">Train</option>
                    <option value="bus">Bus</option>
                    <option value="car">Car / Cab</option>
                    <option value="flight">Flight</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">Daily budget (₹ per person)</label>
                <div className="relative">
                  <Wallet className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="number"
                    min={200}
                    step={100}
                    value={form.dailyBudget}
                    onChange={(e) => setForm({ ...form, dailyBudget: parseInt(e.target.value) || 0 })}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">Travel style</label>
              <select
                value={form.style}
                onChange={(e) => setForm({ ...form, style: e.target.value })}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="balanced">Balanced</option>
                <option value="active">Active & adventurous</option>
                <option value="relaxing">Relaxing</option>
                <option value="cultural">Cultural & historic</option>
                <option value="foodie">Foodie</option>
              </select>
            </div>

            <button
              onClick={generate}
              disabled={!form.destination || !form.origin || loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
              {loading ? "Planning your trip..." : "Generate plan & cost estimate"}
            </button>

            {error && (
              <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </p>
            )}

            {!isAuthenticated && (
              <p className="text-sm text-muted-foreground">
                <Link to="/auth" className="text-primary hover:underline">Sign in</Link> to save itineraries to your profile.
              </p>
            )}
          </div>

          <div className="space-y-8">
            {estimate?.route && <RouteMapCard route={estimate.route} />}

            {estimate && (
              <div className="rounded-2xl bg-card p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                  <IndianRupee className="h-5 w-5 text-primary" />
                  <h3 className="font-heading text-lg font-bold text-foreground">Estimated trip cost</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {form.origin} → {form.destination} • {estimate.people}{" "}
                  {estimate.people === 1 ? "person" : "people"} • {estimate.days} days • {estimate.transportLabel} •{" "}
                  {inr(estimate.dailyBudgetPerPerson)}/person/day personal spending
                </p>
                {estimate.distanceKm > 0 && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Estimated distance: <span className="font-semibold text-foreground">{estimate.distanceKm} km</span>{" "}
                    (round trip included)
                  </p>
                )}
                {estimate.routeError && (
                  <p className="mt-1 text-sm text-destructive">{estimate.routeError}</p>
                )}

                <ul className="mt-5 space-y-3 text-sm">
                  <li className="flex items-start justify-between gap-4 border-b border-border pb-2">
                    <span className="text-muted-foreground">
                      Transportation
                      <span className="block text-xs">{estimate.transportNote}</span>
                    </span>
                    <span className="shrink-0 font-semibold text-foreground">{inr(estimate.transportCost)}</span>
                  </li>
                  <li className="flex items-start justify-between gap-4 border-b border-border pb-2">
                    <span className="text-muted-foreground">
                      Accommodation
                      <span className="block text-xs">
                        {estimate.nights} {estimate.nights === 1 ? "night" : "nights"} ·{" "}
                        {Math.ceil(estimate.people / 2)} room(s)
                      </span>
                    </span>
                    <span className="shrink-0 font-semibold text-foreground">{inr(estimate.accommodationCost)}</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground">Food</span>
                    <span className="font-semibold text-foreground">{inr(estimate.foodCost)}</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground">Local travel</span>
                    <span className="font-semibold text-foreground">{inr(estimate.localTravelCost)}</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground">Activities & tickets</span>
                    <span className="font-semibold text-foreground">{inr(estimate.activityCost)}</span>
                  </li>
                  <li className="flex items-start justify-between gap-4 border-b border-border pb-2">
                    <span className="text-muted-foreground">
                      Buffer & misc
                      <span className="block text-xs">~5% safety margin for the whole trip</span>
                    </span>
                    <span className="shrink-0 font-semibold text-foreground">{inr(estimate.otherCost)}</span>
                  </li>
                </ul>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-border p-4">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">Cost per day</div>
                    <div className="font-heading text-xl font-bold text-foreground">{inr(estimate.perDayCost)}</div>
                  </div>
                  <div className="rounded-xl border border-border p-4">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">Cost per person</div>
                    <div className="font-heading text-xl font-bold text-foreground">{inr(estimate.perPersonCost)}</div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-primary p-4 text-primary-foreground">
                  <div className="text-xs uppercase tracking-wider text-primary-foreground/80">
                    Estimated total for all {estimate.people} {estimate.people === 1 ? "traveler" : "travelers"}
                  </div>
                  <div className="font-heading text-3xl font-bold">{inr(estimate.totalCost)}</div>
                </div>

                <p className="mt-3 text-xs text-muted-foreground">
                  All figures are estimates based on route distance, transport mode and destination price level — not
                  live ticket prices.
                </p>
              </div>
            )}

            {itinerary ? (
              <div className="rounded-2xl bg-card p-6 shadow-sm">
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-foreground">{itinerary.destination}</h2>
                    <p className="text-sm text-muted-foreground">
                      {itinerary.duration_days} days • {itinerary.travelers} travelers • {itinerary.budget_level} •{" "}
                      {itinerary.travel_style}
                    </p>
                  </div>
                  {isAuthenticated && (
                    <button
                      onClick={saveItinerary}
                      className="rounded-full bg-accent-green px-4 py-2 text-sm font-semibold text-accent-green-foreground hover:bg-accent-green/90"
                    >
                      {saved ? "Saved" : "Save"}
                    </button>
                  )}
                </div>
                <div className="space-y-6">
                  {(itinerary.itinerary as Array<{ day: number; title: string; activities: Array<{ time: string; activity: string }> }>).map(
                    (day) => (
                      <div key={day.day} className="rounded-xl border border-border p-4">
                        <h3 className="font-heading text-lg font-bold text-foreground">{day.title}</h3>
                        <ul className="mt-3 space-y-2">
                          {day.activities.map((a, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                              <span className="font-semibold text-primary">{a.time}</span>
                              <span>{a.activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ),
                  )}
                </div>
              </div>
            ) : (
              !estimate && (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-muted p-8 text-center">
                  <Sparkles className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Fill in your trip details to get a route, distance and full cost breakdown.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
