import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DndContext, closestCenter, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, useSortable, arrayMove, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, MapPin, Moon, Plus, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { itineraryStops, ItineraryStop } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/builder")({
  head: () => ({ meta: [{ title: "Itinerary Builder — Traveloop" }, { name: "description", content: "Drag and drop to design your perfect itinerary." }] }),
  component: BuilderPage,
});

function StopCard({ stop, index, onRemove }: { stop: ItineraryStop; index: number; onRemove: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: stop.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.6 : 1 };
  return (
    <div ref={setNodeRef} style={style} className="flex gap-4 rounded-2xl border bg-card p-4 shadow-soft">
      <button {...attributes} {...listeners} className="cursor-grab self-start rounded-md p-1 text-muted-foreground hover:bg-muted active:cursor-grabbing" aria-label="Drag">
        <GripVertical className="h-5 w-5" />
      </button>
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full gradient-ocean font-display text-sm font-semibold text-primary-foreground">{index + 1}</div>
      <img src={stop.image} alt={stop.city} loading="lazy" className="hidden h-20 w-28 rounded-xl object-cover sm:block" />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <div className="font-display text-lg font-semibold">{stop.city}</div>
          <Badge variant="secondary" className="text-[0.7rem]">{stop.country}</Badge>
        </div>
        <div className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{stop.arrival}</span>
          <span className="inline-flex items-center gap-1"><Moon className="h-3 w-3" />{stop.nights} nights</span>
          <span>{stop.hotel}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {stop.activities.map((a) => <Badge key={a} variant="outline" className="rounded-full text-[0.7rem]">{a}</Badge>)}
        </div>
      </div>
      <Button variant="ghost" size="icon" onClick={() => onRemove(stop.id)} aria-label="Remove stop"><Trash2 className="h-4 w-4 text-muted-foreground" /></Button>
    </div>
  );
}

function BuilderPage() {
  const [stops, setStops] = useState<ItineraryStop[]>(itineraryStops);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (over && active.id !== over.id) {
      const oldIdx = stops.findIndex((s) => s.id === active.id);
      const newIdx = stops.findIndex((s) => s.id === over.id);
      setStops(arrayMove(stops, oldIdx, newIdx));
    }
  };
  const remove = (id: string) => setStops((s) => s.filter((x) => x.id !== id));
  const totalNights = stops.reduce((a, s) => a + s.nights, 0);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Itinerary Builder"
        title="Greek Islands Escape"
        description="Drag stops to reorder. Add a city, add activities, add a hotel."
        actions={
          <>
            <Button variant="outline" className="rounded-xl" onClick={() => toast("Saved as draft")}>Save draft</Button>
            <Button className="rounded-xl"><Plus className="mr-1 h-4 w-4" />Add stop</Button>
          </>
        }
      />

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4">
          <div className="text-xs text-muted-foreground">Total stops</div>
          <div className="font-display text-2xl font-semibold">{stops.length}</div>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <div className="text-xs text-muted-foreground">Total nights</div>
          <div className="font-display text-2xl font-semibold">{totalNights}</div>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <div className="mb-1 flex items-center justify-between text-xs"><span className="text-muted-foreground">Planning progress</span><span className="font-medium">68%</span></div>
          <Progress value={68} className="h-2" />
        </div>
      </motion.div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={stops.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          <div className="relative space-y-3">
            <div aria-hidden className="pointer-events-none absolute left-[34px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-primary/40 to-transparent sm:block" />
            {stops.map((s, i) => <StopCard key={s.id} stop={s} index={i} onRemove={remove} />)}
          </div>
        </SortableContext>
      </DndContext>
    </PageShell>
  );
}
