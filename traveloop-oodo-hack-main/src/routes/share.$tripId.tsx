import { createFileRoute, Link } from "@tanstack/react-router";
import { Copy, Heart, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { destinationImages, itineraryStops } from "@/data/mock";

export const Route = createFileRoute("/share/$tripId")({
  head: () => ({
    meta: [
      { title: "Greek Islands Escape — Shared on Traveloop" },
      { name: "description", content: "A 10-day journey across Athens, Mykonos, and Santorini." },
      { property: "og:title", content: "Greek Islands Escape" },
      { property: "og:description", content: "A 10-day journey across Athens, Mykonos, and Santorini." },
    ],
  }),
  component: ShareTripPage,
});

function ShareTripPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between p-5">
        <Link to="/" className="font-display text-xl font-semibold text-primary-foreground drop-shadow">Traveloop</Link>
        <div className="flex gap-2">
          <Button variant="secondary" className="rounded-xl" onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied"); }}><Copy className="mr-1 h-4 w-4" />Copy link</Button>
          <Button className="rounded-xl"><Share2 className="mr-1 h-4 w-4" />Share</Button>
        </div>
      </header>

      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        <img src={destinationImages.santorini} alt="Santorini" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute bottom-10 left-0 right-0 mx-auto max-w-3xl px-6 text-primary-foreground">
          <div className="text-xs uppercase tracking-[0.2em] opacity-90">A 10-day journey</div>
          <h1 className="mt-2 font-display text-5xl font-semibold leading-tight md:text-6xl">Greek Islands Escape</h1>
          <p className="mt-3 max-w-xl opacity-90">Athens, Mykonos, Santorini — sun-bleached white walls, blue domes, and impossibly turquoise sea.</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl space-y-12 px-6 py-16">
        <div className="grid grid-cols-3 gap-4 rounded-2xl border bg-card p-5 text-center">
          <div><div className="font-display text-2xl font-semibold">10</div><div className="text-xs text-muted-foreground">Days</div></div>
          <div><div className="font-display text-2xl font-semibold">3</div><div className="text-xs text-muted-foreground">Cities</div></div>
          <div><div className="font-display text-2xl font-semibold">₹3,04,000</div><div className="text-xs text-muted-foreground">Budget</div></div>
        </div>

        {itineraryStops.map((s, i) => (
          <section key={s.id} className="space-y-4">
            <div className="text-xs uppercase tracking-widest text-primary">Stop {i + 1} · {s.arrival}</div>
            <h2 className="font-display text-3xl font-semibold">{s.city}, {s.country}</h2>
            <img src={s.image} alt={s.city} loading="lazy" className="h-72 w-full rounded-2xl object-cover shadow-elegant" />
            <p className="text-muted-foreground">
              {s.nights} nights at {s.hotel}. Highlights include {s.activities.join(", ").toLowerCase()} — taken slow, with plenty of room to wander.
            </p>
          </section>
        ))}

        <div className="flex flex-col items-center gap-3 rounded-3xl gradient-hero p-10 text-center text-primary-foreground shadow-glow">
          <Heart className="h-7 w-7" />
          <h3 className="font-display text-2xl font-semibold">Love this itinerary?</h3>
          <p className="max-w-md text-sm opacity-90">Copy it to your own Traveloop account and customize it for your trip.</p>
          <Button asChild size="lg" className="mt-1 rounded-xl bg-white text-foreground hover:bg-white/90"><Link to="/signup">Copy this trip</Link></Button>
        </div>
      </article>
    </div>
  );
}
