import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { journalEntries } from "@/data/mock";

export const Route = createFileRoute("/_app/journal")({
  head: () => ({ meta: [{ title: "Journal — Traveloop" }, { name: "description", content: "Capture travel moments and memories." }] }),
  component: JournalPage,
});

function JournalPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Journal"
        title="Travel memories, kept safe"
        description="Write notes by day, attach photos, and revisit them anytime."
        actions={<Button className="rounded-xl"><Plus className="mr-1 h-4 w-4" />New entry</Button>}
      />

      <div className="relative">
        <div aria-hidden className="pointer-events-none absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-accent/30 to-transparent md:left-1/2" />
        <ol className="space-y-8">
          {journalEntries.map((j, i) => (
            <motion.li key={j.id}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 ? "md:[direction:rtl]" : ""}`}>
              <div className="md:[direction:ltr]">
                <div className="absolute left-3 top-3 grid h-3 w-3 place-items-center rounded-full bg-primary ring-4 ring-background md:left-1/2 md:-translate-x-1/2" />
                <div className="ml-10 overflow-hidden rounded-2xl border bg-card shadow-soft md:ml-0">
                  {j.image && <img src={j.image} alt={j.title} loading="lazy" className="h-44 w-full object-cover" />}
                  <div className="p-5">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{new Date(j.date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })} · {j.city}</div>
                    <h3 className="mt-1 font-display text-xl font-semibold">{j.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{j.body}</p>
                  </div>
                </div>
              </div>
              <div />
            </motion.li>
          ))}
        </ol>
      </div>
    </PageShell>
  );
}
