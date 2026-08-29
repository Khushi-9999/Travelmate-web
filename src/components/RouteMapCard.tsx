import { MapPin, Navigation, Clock, Route as RouteIcon } from "lucide-react";
import type { RouteResult } from "@/lib/trip.functions";

export function RouteMapCard({ route }: { route: RouteResult }) {
  return (
    <div className="rounded-2xl bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-2">
        <RouteIcon className="h-5 w-5 text-primary" />
        <h3 className="font-heading text-lg font-bold text-foreground">Route map</h3>
      </div>

      <div className="rounded-xl border border-border bg-muted p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-start gap-3">
            <span className="mt-1 rounded-full bg-accent-green p-2 text-accent-green-foreground">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">From</div>
              <div className="font-heading text-base font-bold text-foreground">{route.from}</div>
              <div className="truncate text-xs text-muted-foreground">{route.fromLabel}</div>
            </div>
          </div>

          <div className="flex flex-1 items-center gap-2 px-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent-green" />
            <span className="h-0.5 flex-1 bg-gradient-to-r from-accent-green via-primary to-accent-orange" />
            <Navigation className="h-4 w-4 shrink-0 rotate-45 text-primary" />
            <span className="h-0.5 flex-1 bg-gradient-to-r from-accent-orange via-primary to-accent-orange" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent-orange" />
          </div>

          <div className="flex flex-1 items-start gap-3 sm:justify-end">
            <span className="mt-1 rounded-full bg-accent-orange p-2 text-accent-orange-foreground">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">To</div>
              <div className="font-heading text-base font-bold text-foreground">{route.to}</div>
              <div className="truncate text-xs text-muted-foreground">{route.toLabel}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {route.source === "road" ? "Road distance" : "Approx. distance"}
          </div>
          <div className="font-heading text-2xl font-bold text-foreground">
            Approx. {route.distanceKm}+ km
          </div>
        </div>
        <div className="rounded-xl border border-border p-4">
          <div className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> Driving time
          </div>
          <div className="font-heading text-2xl font-bold text-foreground">~{route.durationHours} hrs</div>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-border">
        <iframe
          title={`Map from ${route.from} to ${route.to}`}
          className="h-64 w-full"
          loading="lazy"
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${
            Math.min(route.fromCoords.lon, route.toCoords.lon) - 1
          }%2C${Math.min(route.fromCoords.lat, route.toCoords.lat) - 1}%2C${
            Math.max(route.fromCoords.lon, route.toCoords.lon) + 1
          }%2C${Math.max(route.fromCoords.lat, route.toCoords.lat) + 1}&layer=mapnik&marker=${
            route.toCoords.lat
          }%2C${route.toCoords.lon}`}
        />
      </div>
    </div>
  );
}
