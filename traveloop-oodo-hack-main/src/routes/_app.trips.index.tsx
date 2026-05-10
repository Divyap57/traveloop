import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Grid3x3, List, Plus, Search, SlidersHorizontal } from "lucide-react";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useAllTrips } from "@/store/trips";
import { TripCard } from "@/components/TripCard";

export const Route = createFileRoute("/_app/trips/")({
  head: () => ({ meta: [{ title: "My Trips — Traveloop" }, { name: "description", content: "All your planned adventures in one place." }] }),
  component: TripsPage,
});

function TripsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [q, setQ] = useState("");
  const trips = useAllTrips();
  const filtered = trips.filter((t) =>
    [t.name, t.destination, t.country].some((s) => s.toLowerCase().includes(q.toLowerCase())));

  return (
    <PageShell>
      <PageHeader
        eyebrow="My Trips"
        title="Your adventures"
        description="Manage upcoming, ongoing, and past travels."
        actions={
          <Button asChild className="rounded-xl"><Link to="/trips/new"><Plus className="mr-1 h-4 w-4" />New trip</Link></Button>
        }
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search trips…" className="h-11 rounded-xl pl-10" />
        </div>
        <Button variant="outline" className="rounded-xl"><SlidersHorizontal className="mr-1 h-4 w-4" />Filters</Button>
        <ToggleGroup type="single" value={view} onValueChange={(v) => v && setView(v as "grid" | "list")} className="rounded-xl border p-0.5">
          <ToggleGroupItem value="grid" className="rounded-lg"><Grid3x3 className="h-4 w-4" /></ToggleGroupItem>
          <ToggleGroupItem value="list" className="rounded-lg"><List className="h-4 w-4" /></ToggleGroupItem>
        </ToggleGroup>
      </div>

      {view === "grid" ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t, i) => <TripCard key={t.id} trip={t} index={i} />)}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((t) => (
            <div key={t.id} className="group flex flex-col gap-4 rounded-2xl border bg-card p-3 transition hover:shadow-soft sm:flex-row sm:items-center">
              <img src={t.image} alt={t.destination} loading="lazy" className="h-28 w-full rounded-xl object-cover sm:h-20 sm:w-32" />
              <div className="flex-1">
                <div className="font-display text-lg font-semibold">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.destination}, {t.country} · {t.cities} cities · {t.travelers} travelers</div>
              </div>
              <div className="text-right">
                <div className="font-display text-lg font-semibold">₹{t.budget.toLocaleString("en-IN")}</div>
                <div className="text-xs text-muted-foreground">{t.progress}% planned</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </PageShell>
  );
}
