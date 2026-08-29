import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type RouteResult = {
  from: string;
  to: string;
  fromLabel: string;
  toLabel: string;
  fromCoords: { lat: number; lon: number };
  toCoords: { lat: number; lon: number };
  distanceKm: number;
  durationHours: number;
  source: "road" | "estimate";
};

export type TripEstimate = {
  route: RouteResult | null;
  routeError: string | null;
  people: number;
  days: number;
  nights: number;
  transportMode: string;
  transportLabel: string;
  dailyBudgetPerPerson: number;
  currency: string;
  distanceKm: number;
  transportCost: number;
  transportNote: string;
  accommodationCost: number;
  foodCost: number;
  localTravelCost: number;
  activityCost: number;
  otherCost: number;
  perDayCost: number;
  perPersonCost: number;
  totalCost: number;
  destinationAverageCost: number | null;
  priceLevel: number;
};

const UA = "TravelMate/1.0 (trip planner)";

async function geocode(query: string): Promise<{ lat: number; lon: number; label: string } | null> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&q=${encodeURIComponent(query)}`;
  try {
    const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
    if (!res.ok) return null;
    const json = (await res.json()) as Array<{ lat: string; lon: string; display_name: string }>;
    const hit = json[0];
    if (!hit) return null;
    return { lat: Number(hit.lat), lon: Number(hit.lon), label: hit.display_name };
  } catch {
    return null;
  }
}

function haversineKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

async function resolveRoute(from: string, to: string): Promise<RouteResult | null> {
  const [a, b] = await Promise.all([geocode(from), geocode(to)]);
  if (!a || !b) return null;

  let distanceKm = Math.round(haversineKm(a, b) * 1.25);
  let durationHours = Math.round((distanceKm / 50) * 10) / 10;
  let source: RouteResult["source"] = "estimate";

  try {
    const osrm = `https://router.project-osrm.org/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=false&alternatives=false`;
    const res = await fetch(osrm, { headers: { "User-Agent": UA } });
    if (res.ok) {
      const json = (await res.json()) as { routes?: Array<{ distance: number; duration: number }> };
      const r = json.routes?.[0];
      if (r) {
        distanceKm = Math.round(r.distance / 1000);
        durationHours = Math.round((r.duration / 3600) * 10) / 10;
        source = "road";
      }
    }
  } catch {
    // keep the straight-line based estimate
  }

  return {
    from,
    to,
    fromLabel: a.label,
    toLabel: b.label,
    fromCoords: { lat: a.lat, lon: a.lon },
    toCoords: { lat: b.lat, lon: b.lon },
    distanceKm,
    durationHours,
    source,
  };
}

export const getRoute = createServerFn({ method: "POST" })
  .inputValidator((input: { from: string; to: string }) => {
    const from = String(input?.from ?? "").trim().slice(0, 120);
    const to = String(input?.to ?? "").trim().slice(0, 120);
    if (!from || !to) throw new Error("Both starting location and destination are required.");
    return { from, to };
  })
  .handler(async ({ data }) => {
    const route = await resolveRoute(data.from, data.to);
    if (!route) throw new Error("Could not locate one of those places. Try a nearby city name.");
    return route;
  });

const TRANSPORT_LABEL: Record<string, string> = {
  bus: "Bus",
  train: "Train",
  car: "Car / Cab",
  flight: "Flight",
};

/**
 * Realistic, distance-based one-way fare estimates for India (₹).
 * Train/bus are per person; car is per vehicle (fuel + tolls).
 */
function oneWayTransportCost(mode: string, km: number, people: number): { cost: number; note: string } {
  const d = Math.max(km, 0);

  if (mode === "train") {
    // Sleeper/2S style fare: small base + tapering per-km rate.
    const perKm = d <= 150 ? 0.75 : d <= 500 ? 0.55 : 0.42;
    const fare = Math.max(60, Math.round(40 + d * perKm));
    return {
      cost: fare * people,
      note: `Estimated sleeper-class fare ≈ ₹${fare.toLocaleString("en-IN")} per person each way.`,
    };
  }

  if (mode === "bus") {
    const perKm = d <= 150 ? 1.5 : d <= 500 ? 1.25 : 1.05;
    const fare = Math.max(50, Math.round(30 + d * perKm));
    return {
      cost: fare * people,
      note: `Estimated state/private bus fare ≈ ₹${fare.toLocaleString("en-IN")} per person each way.`,
    };
  }

  if (mode === "car") {
    // Fuel + tolls for the whole vehicle; extra vehicle for larger groups.
    const vehicles = Math.max(1, Math.ceil(people / 5));
    const fare = Math.round(d * 7.5 + d * 0.9 + 150); // fuel + tolls + parking buffer
    return {
      cost: fare * vehicles,
      note:
        `Fuel, tolls and parking ≈ ₹${fare.toLocaleString("en-IN")} per vehicle each way` +
        (vehicles > 1 ? ` (${vehicles} vehicles for ${people} people).` : "."),
    };
  }

  // flight
  const fare = Math.max(2200, Math.round(1800 + d * 3.4));
  return {
    cost: fare * people,
    note:
      d < 300
        ? `Very short hop — flights are rarely available. Indicative fare ≈ ₹${fare.toLocaleString("en-IN")} per person each way.`
        : `Indicative economy airfare ≈ ₹${fare.toLocaleString("en-IN")} per person each way.`,
  };
}

export const estimateTrip = createServerFn({ method: "POST" })
  .inputValidator((input: {
    from: string;
    to: string;
    people: number;
    days: number;
    transportMode: string;
    dailyBudget: number;
    includeAccommodation?: boolean;
    includeFood?: boolean;
    includeLocalTravel?: boolean;
    roundTrip?: boolean;
  }) => ({
    from: String(input?.from ?? "").trim().slice(0, 120),
    to: String(input?.to ?? "").trim().slice(0, 120),
    people: Math.min(Math.max(Math.round(Number(input?.people) || 1), 1), 30),
    days: Math.min(Math.max(Math.round(Number(input?.days) || 1), 1), 30),
    transportMode: ["bus", "train", "car", "flight"].includes(String(input?.transportMode))
      ? String(input.transportMode)
      : "train",
    dailyBudget: Math.min(Math.max(Math.round(Number(input?.dailyBudget) || 0), 0), 100000),
    includeAccommodation: input?.includeAccommodation !== false,
    includeFood: input?.includeFood !== false,
    includeLocalTravel: input?.includeLocalTravel !== false,
    roundTrip: input?.roundTrip !== false,
  }))
  .handler(async ({ data }): Promise<TripEstimate> => {
    const { people, days, transportMode, dailyBudget } = data;

    let route: RouteResult | null = null;
    let routeError: string | null = null;
    if (data.from && data.to) {
      try {
        route = await resolveRoute(data.from, data.to);
        if (!route) routeError = "Could not locate one of those places, so the distance is unavailable.";
      } catch {
        routeError = "The routing service is unavailable right now, so the distance could not be calculated.";
      }
    }
    const distanceKm = route?.distanceKm ?? 0;

    // Destination price level comes from the database, so costs differ per place.
    let destinationAverageCost: number | null = null;
    try {
      const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
      const supabasePublic = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
        auth: { persistSession: false, autoRefreshToken: false },
        global: {
          fetch: (input, init) => {
            const h = new Headers(init?.headers);
            if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
            h.set("apikey", key);
            return fetch(input, { ...init, headers: h });
          },
        },
      });
      const { data: rows } = await supabasePublic
        .from("destinations")
        .select("name, city, average_cost")
        .limit(50);
      const needle = data.to.toLowerCase();
      const match = (rows ?? []).find(
        (r) =>
          needle.includes(r.name.toLowerCase()) ||
          r.name.toLowerCase().includes(needle) ||
          (r.city ? needle.includes(r.city.toLowerCase()) : false),
      );
      destinationAverageCost = match?.average_cost ?? null;
    } catch {
      destinationAverageCost = null;
    }

    // 1.0 = average Indian city (₹2000/day baseline in the data set)
    const priceLevel = destinationAverageCost
      ? Math.min(Math.max(destinationAverageCost / 2000, 0.6), 2.5)
      : 1;

    // --- Transport: distance + mode + people driven, completely separate from the daily budget
    const oneWay = oneWayTransportCost(transportMode, distanceKm, people);
    const legs = data.roundTrip ? 2 : 1;
    const transportCost = distanceKm > 0 ? oneWay.cost * legs : 0;
    const transportNote =
      distanceKm > 0
        ? `${oneWay.note} ${legs === 2 ? "Return journey included." : "One way only."}`
        : "Distance unavailable, so transport could not be estimated.";

    // --- Stay: rooms x nights (two guests share a room)
    const nights = Math.max(days - 1, 0);
    const rooms = Math.ceil(people / 2);
    const roomRate = Math.round(1200 * priceLevel);
    const accommodationCost = data.includeAccommodation ? roomRate * rooms * nights : 0;

    // --- Per-person daily living budget, split transparently into food, local
    // travel and activities. This avoids double-counting the daily budget as an
    // EXTRA lump of cash on top of food — instead the daily budget is what the
    // itemized per-day costs are spent from.
    const perPersonDaily = Math.max(dailyBudget, 0);
    const foodPerDay = Math.round(Math.min(perPersonDaily * 0.45, 500));
    const localPerDay = Math.round(Math.min(perPersonDaily * 0.25, 300));
    const activityPerDay = Math.round(Math.min(perPersonDaily * 0.28, 400));

    const foodCost = data.includeFood ? foodPerDay * people * days : 0;
    const localTravelCost = data.includeLocalTravel ? localPerDay * people * days : 0;
    const activityCost = activityPerDay * people * days;

    // --- Small group buffer only (5%), NOT dailyBudget × people × days.
    const tripSubtotal = transportCost + accommodationCost + foodCost + localTravelCost + activityCost;
    const otherCost = Math.round(tripSubtotal * 0.05);

    const totalCost = tripSubtotal + otherCost;

    return {
      route,
      routeError,
      people,
      days,
      nights,
      transportMode,
      transportLabel: TRANSPORT_LABEL[transportMode] ?? "Train",
      dailyBudgetPerPerson: dailyBudget,
      currency: "INR",
      distanceKm,
      transportCost,
      transportNote,
      accommodationCost,
      foodCost,
      localTravelCost,
      activityCost,
      otherCost,
      perDayCost: Math.round(totalCost / days),
      perPersonCost: Math.round(totalCost / people),
      totalCost,
      destinationAverageCost,
      priceLevel: Math.round(priceLevel * 100) / 100,
    };
  });
