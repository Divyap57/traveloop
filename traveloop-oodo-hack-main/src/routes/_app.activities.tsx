import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { activities } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/activities")({
  head: () => ({ meta: [{ title: "Activities — Traveloop" }, { name: "description", content: "Find tours, experiences, and adventures." }] }),
  component: ActivitiesPage,
});

const categories = ["All", "Adventure", "Food", "Sightseeing", "Culture", "Nature", "Nightlife"];

function ActivitiesPage() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? activities : activities.filter((a) => a.category === cat);

  return (
    <PageShell>
      <PageHeader eyebrow="Activities" title="Things to do" description="From sunrise hikes to candlelit dinners — your next memory awaits." />

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted"}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a, i) => (
          <motion.div key={a.id}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            className="group overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-elegant">
            <div className="relative h-44 overflow-hidden">
              <img src={a.image} alt={a.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <Badge className="absolute left-3 top-3 border-0 bg-white/95 text-foreground backdrop-blur">{a.category}</Badge>
              <div className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white backdrop-blur">{a.level}</div>
            </div>
            <div className="p-4">
              <div className="font-display text-base font-semibold">{a.title}</div>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{a.description}</p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{a.duration}</span>
                  <span className="inline-flex items-center gap-1">{a.cost === 0 ? "Free" : `₹${a.cost.toLocaleString("en-IN")}`}</span>
                </div>
                <Button size="sm" variant="ghost" onClick={() => toast.success(`${a.title} added`)}><Plus className="mr-1 h-4 w-4" />Add</Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}
