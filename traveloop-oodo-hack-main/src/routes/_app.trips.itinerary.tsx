import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Clock, Download, MapPin, Share2 } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { itineraryStops } from "@/data/mock";

export const Route = createFileRoute("/_app/trips/itinerary")({
  head: () => ({ meta: [{ title: "Itinerary — Traveloop" }, { name: "description", content: "Day-by-day trip itinerary." }] }),
  component: ItineraryPage,
});

const days = [
  { date: "Jun 12", city: "Athens", items: [{ time: "09:00", title: "Acropolis tour", cost: 35 }, { time: "13:00", title: "Lunch at Klepsidra", cost: 28 }, { time: "19:00", title: "Plaka stroll & dinner", cost: 60 }] },
  { date: "Jun 13", city: "Athens", items: [{ time: "10:00", title: "National Museum", cost: 12 }, { time: "16:00", title: "Lycabettus sunset", cost: 0 }] },
  { date: "Jun 14", city: "Mykonos", items: [{ time: "08:30", title: "Ferry to Mykonos", cost: 65 }, { time: "15:00", title: "Paradise Beach", cost: 25 }, { time: "20:00", title: "Little Venice dinner", cost: 90 }] },
  { date: "Jun 17", city: "Santorini", items: [{ time: "11:00", title: "Caldera cruise", cost: 95 }, { time: "19:30", title: "Oia sunset & wine", cost: 70 }] },
];

function ItineraryPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Greek Islands Escape"
        title="Your itinerary"
        description="A 10-day journey across Athens, Mykonos, and Santorini."
        actions={
          <>
            <Button variant="outline" className="rounded-xl" onClick={() => toast("PDF export coming soon")}><Download className="mr-1 h-4 w-4" />Download</Button>
            <Button className="rounded-xl" asChild><Link to="/share/$tripId" params={{ tripId: "demo" }}><Share2 className="mr-1 h-4 w-4" />Share</Link></Button>
          </>
        }
      />

      <Tabs defaultValue="timeline" className="w-full">
        <TabsList className="mb-5 rounded-xl">
          <TabsTrigger value="timeline" className="rounded-lg">Timeline</TabsTrigger>
          <TabsTrigger value="list" className="rounded-lg">List</TabsTrigger>
          <TabsTrigger value="calendar" className="rounded-lg">Calendar</TabsTrigger>
        </TabsList>

        <TabsContent value="timeline">
          <div className="space-y-6">
            {days.map((d, di) => (
              <motion.div key={d.date} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: di * 0.06 }}>
                <div className="mb-2 flex items-center gap-2">
                  <Badge className="rounded-full gradient-ocean text-primary-foreground">{d.date}</Badge>
                  <span className="font-display text-lg font-semibold">{d.city}</span>
                </div>
                <div className="space-y-2 border-l-2 border-dashed border-primary/30 pl-5">
                  {d.items.map((it, i) => (
                    <Card key={i} className="border-0 shadow-soft">
                      <CardContent className="flex items-center justify-between gap-3 p-4">
                        <div className="flex items-center gap-3">
                          <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><Clock className="h-4 w-4" /></div>
                          <div><div className="font-medium">{it.title}</div><div className="text-xs text-muted-foreground">{it.time}</div></div>
                        </div>
                        <div className="text-sm font-medium">{it.cost === 0 ? "Free" : `₹${it.cost.toLocaleString("en-IN")}`}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list">
          <Card className="border-0 shadow-soft">
            <CardContent className="divide-y p-0">
              {days.flatMap((d) => d.items.map((it, i) => (
                <div key={`${d.date}-${i}`} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{it.title}</div>
                      <div className="text-xs text-muted-foreground">{d.date} · {it.time} · {d.city}</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium">{it.cost === 0 ? "Free" : `₹${it.cost.toLocaleString("en-IN")}`}</div>
                </div>
              )))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {itineraryStops.map((s) => (
              <Card key={s.id} className="overflow-hidden border-0 shadow-soft">
                <img src={s.image} alt={s.city} loading="lazy" className="h-32 w-full object-cover" />
                <CardContent className="p-4">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.arrival} · {s.nights}n</div>
                  <div className="font-display text-base font-semibold">{s.city}</div>
                  <div className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{s.country}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}
