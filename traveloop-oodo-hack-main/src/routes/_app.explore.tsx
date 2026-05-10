import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { destinations } from "@/data/mock";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/explore")({
  head: () => ({ meta: [{ title: "Explore Cities — Traveloop" }, { name: "description", content: "Discover your next destination." }] }),
  component: ExplorePage,
});

function ExplorePage() {
  const [q, setQ] = useState("");
  const filtered = destinations.filter((d) => [d.city, d.country].some((s) => s.toLowerCase().includes(q.toLowerCase())));

  return (
    <PageShell>
      <PageHeader eyebrow="Explore" title="Find your next destination" description="Hand-picked cities, sorted by what travelers love right now." />

      <div className="mb-6 flex flex-col gap-3 md:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search cities or countries…" className="h-11 rounded-xl pl-10" />
        </div>
        <Select defaultValue="all"><SelectTrigger className="h-11 rounded-xl md:w-44"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">All regions</SelectItem><SelectItem value="eu">Europe</SelectItem><SelectItem value="as">Asia</SelectItem><SelectItem value="am">Americas</SelectItem></SelectContent>
        </Select>
        <Select defaultValue="any"><SelectTrigger className="h-11 rounded-xl md:w-44"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="any">Any budget</SelectItem><SelectItem value="low">Under ₹8,000/day</SelectItem><SelectItem value="mid">₹8,000–16,000/day</SelectItem><SelectItem value="high">₹16,000+/day</SelectItem></SelectContent>
        </Select>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 font-display text-lg font-semibold">Trending now</h2>
        <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-2">
          {destinations.map((d) => (
            <div key={`t-${d.id}`} className="group relative h-32 w-56 shrink-0 overflow-hidden rounded-2xl">
              <img src={d.image} alt={d.city} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-2 left-3 right-3 text-white">
                <div className="text-sm font-medium">{d.city}</div>
                <div className="text-xs opacity-80">{d.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d, i) => (
          <motion.div key={d.id}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            whileHover={{ y: -4 }}
            className="group overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-elegant">
            <div className="relative h-48 overflow-hidden">
              <img src={d.image} alt={d.city} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <Badge className="absolute right-3 top-3 border-0 bg-white/95 text-foreground backdrop-blur">{d.popularity}% love it</Badge>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display text-lg font-semibold">{d.city}</div>
                  <div className="text-sm text-muted-foreground">{d.country}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">From</div>
                  <div className="font-display font-semibold">₹{(d.cost * 80).toLocaleString("en-IN")}/day</div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {d.tags.map((t) => <Badge key={t} variant="secondary" className="rounded-full text-[0.7rem]">{t}</Badge>)}
              </div>
              <Button onClick={() => toast.success(`${d.city} added to your trip`)} className="mt-4 w-full rounded-xl" variant="outline">
                <Plus className="mr-1 h-4 w-4" />Add to trip
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}
