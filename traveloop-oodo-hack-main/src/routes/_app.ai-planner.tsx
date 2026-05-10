import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles, Loader2, Clock, MapPin, Lightbulb, Wand2,
  Pencil, Check, Trash2, Plus, Save, Wallet, TrendingUp, TrendingDown,
} from "lucide-react";
import { toast } from "sonner";
import { formatRs } from "@/lib/currency";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { addTrip, type SavedItinerary, type SavedActivity, type SavedDay } from "@/store/trips";
import { destinationImages } from "@/data/mock";

export const Route = createFileRoute("/_app/ai-planner")({
  head: () => ({
    meta: [
      { title: "AI Trip Planner — Traveloop" },
      { name: "description", content: "Generate a personalized itinerary in seconds with Lovable AI." },
    ],
  }),
  component: AiPlannerPage,
});

type Itinerary = {
  title: string;
  summary: string;
  days: SavedDay[];
  packingHighlights?: string[];
  estimatedTotal: number;
};

const INTERESTS = [
  "Food & dining", "Culture & history", "Nature & hiking", "Beaches",
  "Nightlife", "Shopping", "Art & museums", "Adventure sports",
  "Wellness", "Photography", "Local markets", "Architecture",
];

function imageForDestination(dest: string): string {
  const key = dest.toLowerCase();
  for (const [name, img] of Object.entries(destinationImages)) {
    if (key.includes(name)) return img as string;
  }
  // Fallback to a stable Unsplash photo
  return `https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80&auto=format&fit=crop`;
}

function emptyActivity(): SavedActivity {
  return { time: "10:00", title: "New activity", description: "", category: "Other", estimatedCost: 0, durationHours: 1 };
}

function AiPlannerPage() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("Lisbon, Portugal");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [pace, setPace] = useState("Balanced");
  const [budget, setBudget] = useState("Mid-range");
  const [notes, setNotes] = useState("");
  const [interests, setInterests] = useState<string[]>(["Food & dining", "Culture & history"]);
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const travelersNum = Math.max(1, Number(travelers) || 1);

  // Live computed totals — react to every activity edit before saving.
  const live = useMemo(() => {
    if (!itinerary) return null;
    const perDay = itinerary.days.map((d) =>
      d.activities.reduce((sum, a) => sum + (Number(a.estimatedCost) || 0), 0),
    );
    const perPerson = perDay.reduce((a, b) => a + b, 0);
    const trip = perPerson * travelersNum;
    const original = itinerary.estimatedTotal;
    const delta = perPerson - original;
    return { perDay, perPerson, trip, original, delta };
  }, [itinerary, travelersNum]);

  const toggleInterest = (i: string) =>
    setInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  const generate = async () => {
    if (!destination.trim() || !startDate || !endDate) {
      toast.error("Please fill destination and dates.");
      return;
    }
    setLoading(true);
    setItinerary(null);
    setEditing(false);
    try {
      const res = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          destination, startDate, endDate,
          travelers: Number(travelers) || 1,
          pace, budget, interests, notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setItinerary({ ...data, days: data.days.map((d: SavedDay) => ({ ...d, notes: d.notes ?? "" })) });
      toast.success("Your itinerary is ready");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const updateDay = (idx: number, patch: Partial<SavedDay>) => {
    setItinerary((it) => it && {
      ...it,
      days: it.days.map((d, i) => (i === idx ? { ...d, ...patch } : d)),
    });
  };
  const updateActivity = (di: number, ai: number, patch: Partial<SavedActivity>) => {
    setItinerary((it) => it && {
      ...it,
      days: it.days.map((d, i) =>
        i !== di ? d : { ...d, activities: d.activities.map((a, j) => (j === ai ? { ...a, ...patch } : a)) },
      ),
    });
  };
  const removeActivity = (di: number, ai: number) => {
    setItinerary((it) => it && {
      ...it,
      days: it.days.map((d, i) =>
        i !== di ? d : { ...d, activities: d.activities.filter((_, j) => j !== ai) },
      ),
    });
  };
  const addActivity = (di: number) => {
    setItinerary((it) => it && {
      ...it,
      days: it.days.map((d, i) =>
        i !== di ? d : { ...d, activities: [...d.activities, emptyActivity()] },
      ),
    });
  };

  const saveAsTrip = () => {
    if (!itinerary) return;
    setSaving(true);
    try {
      const [city, ...rest] = destination.split(",").map((s) => s.trim());
      const country = rest.join(", ") || city;
      const perPerson = live?.perPerson ?? itinerary.estimatedTotal;
      const saved: SavedItinerary = {
        summary: itinerary.summary,
        days: itinerary.days,
        packingHighlights: itinerary.packingHighlights,
        estimatedTotal: perPerson,
      };
      addTrip({
        id: `t-ai-${Date.now()}`,
        name: itinerary.title,
        destination: city || destination,
        country,
        image: imageForDestination(destination),
        startDate, endDate,
        budget: perPerson * travelersNum,
        spent: 0,
        cities: 1,
        travelers: travelersNum,
        type: "Solo",
        progress: 30,
        itinerary: saved,
        createdFromAI: true,
      });
      toast.success("Trip saved to My Trips");
      navigate({ to: "/trips" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="AI Planner"
        title="Plan your next trip with AI"
        description="Tell us where, when, and what you love — we'll draft a day-by-day itinerary in seconds."
      />

      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <Card className="border-0 shadow-soft">
          <CardContent className="space-y-5 p-6">
            <div className="space-y-2">
              <Label>Destination</Label>
              <Input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Kyoto, Japan" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Start date</Label>
                <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>End date</Label>
                <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <Label>Travelers</Label>
                <Input type="number" min={1} value={travelers} onChange={(e) => setTravelers(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Pace</Label>
                <Select value={pace} onValueChange={setPace}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Relaxed">Relaxed</SelectItem>
                    <SelectItem value="Balanced">Balanced</SelectItem>
                    <SelectItem value="Packed">Packed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Budget</Label>
                <Select value={budget} onValueChange={setBudget}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Budget">Budget</SelectItem>
                    <SelectItem value="Mid-range">Mid-range</SelectItem>
                    <SelectItem value="Luxury">Luxury</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Interests</Label>
              <div className="flex flex-wrap gap-1.5">
                {INTERESTS.map((i) => {
                  const on = interests.includes(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleInterest(i)}
                      className={`rounded-full border px-3 py-1 text-xs transition ${
                        on ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
                      }`}
                    >
                      {i}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Anything else?</Label>
              <Textarea
                placeholder="Traveling with kids, vegetarian, want a day trip to…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <Button onClick={generate} disabled={loading} className="w-full rounded-xl gradient-ocean text-primary-foreground shadow-glow">
              {loading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Crafting your itinerary…</>
              ) : (
                <><Wand2 className="mr-2 h-4 w-4" />Generate itinerary</>
              )}
            </Button>
          </CardContent>
        </Card>

        <div>
          {!itinerary && !loading && (
            <Card className="flex h-full min-h-[420px] items-center justify-center border-0 shadow-soft">
              <CardContent className="text-center">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl gradient-sunset shadow-glow">
                  <Sparkles className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="font-display text-xl font-semibold">Your trip, drafted by AI</div>
                <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                  Fill in the form and we'll generate a day-by-day plan with timing, costs, and local tips.
                </p>
              </CardContent>
            </Card>
          )}

          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-32 animate-pulse rounded-2xl border bg-muted/40" />
              ))}
            </div>
          )}

          {itinerary && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <Card className="overflow-hidden border-0 shadow-elegant">
                <div className="gradient-ocean p-6 text-primary-foreground">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs uppercase tracking-widest opacity-80">AI-generated itinerary</div>
                      {editing ? (
                        <Input
                          value={itinerary.title}
                          onChange={(e) => setItinerary({ ...itinerary, title: e.target.value })}
                          className="mt-1 border-white/30 bg-white/10 text-2xl font-semibold text-white placeholder:text-white/60"
                        />
                      ) : (
                        <h2 className="mt-1 font-display text-2xl font-semibold">{itinerary.title}</h2>
                      )}
                      {editing ? (
                        <Textarea
                          rows={2}
                          value={itinerary.summary}
                          onChange={(e) => setItinerary({ ...itinerary, summary: e.target.value })}
                          className="mt-2 border-white/30 bg-white/10 text-sm text-white placeholder:text-white/60"
                        />
                      ) : (
                        <p className="mt-2 max-w-2xl text-sm opacity-90">{itinerary.summary}</p>
                      )}
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setEditing((e) => !e)}
                        className="rounded-lg bg-white/20 text-white backdrop-blur hover:bg-white/30"
                      >
                        {editing ? <><Check className="mr-1 h-4 w-4" />Done</> : <><Pencil className="mr-1 h-4 w-4" />Edit</>}
                      </Button>
                      <Button
                        size="sm"
                        onClick={saveAsTrip}
                        disabled={saving}
                        className="rounded-lg bg-white text-primary hover:bg-white/90"
                      >
                        <Save className="mr-1 h-4 w-4" />Save as trip
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                    <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur">
                      {itinerary.days.length} days · {travelersNum} traveler{travelersNum > 1 ? "s" : ""}
                    </Badge>
                    <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur">
                      {formatRs(live?.perPerson ?? itinerary.estimatedTotal)} pp
                    </Badge>
                    <Badge className="border-0 bg-white text-primary">
                      <Wallet className="mr-1 h-3 w-3" />
                      Trip total {formatRs(live?.trip ?? itinerary.estimatedTotal * travelersNum)}
                    </Badge>
                    {live && live.delta !== 0 && (
                      <Badge
                        variant="secondary"
                        className={`backdrop-blur ${live.delta > 0 ? "bg-warning/30 text-white" : "bg-success/30 text-white"}`}
                      >
                        {live.delta > 0 ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                        {live.delta > 0 ? "+" : "−"}{formatRs(Math.abs(live.delta))} vs original
                      </Badge>
                    )}
                  </div>
                </div>
              </Card>

              {live && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="sticky top-16 z-10 rounded-2xl border bg-card/85 p-4 shadow-soft backdrop-blur-xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl gradient-sunset text-primary-foreground shadow-glow">
                        <Wallet className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-widest text-muted-foreground">Live trip estimate</div>
                        <div className="font-display text-2xl font-semibold leading-tight">
                          {formatRs(live.trip)}
                          <span className="ml-2 text-sm font-normal text-muted-foreground">
                            {formatRs(live.perPerson)} × {travelersNum}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="rounded-lg bg-muted/60 px-3 py-1.5">
                        <div className="text-muted-foreground">Original</div>
                        <div className="font-medium">{formatRs(live.original)} pp</div>
                      </div>
                      <div className={`rounded-lg px-3 py-1.5 ${live.delta > 0 ? "bg-warning/15 text-warning-foreground" : live.delta < 0 ? "bg-success/15 text-success" : "bg-muted/60"}`}>
                        <div className="opacity-70">Change</div>
                        <div className="inline-flex items-center gap-1 font-medium">
                          {live.delta > 0 ? <TrendingUp className="h-3 w-3" /> : live.delta < 0 ? <TrendingDown className="h-3 w-3" /> : null}
                          {live.delta === 0 ? "No change" : `${live.delta > 0 ? "+" : "−"}${formatRs(Math.abs(live.delta))}`}
                        </div>
                      </div>
                      <div className="rounded-lg bg-muted/60 px-3 py-1.5">
                        <div className="text-muted-foreground">Per day</div>
                        <div className="font-medium">{formatRs(live.perPerson / Math.max(1, itinerary.days.length))}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {itinerary.days.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Card className="border-0 shadow-soft">
                    <CardContent className="p-6">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="text-xs uppercase tracking-widest text-primary">Day {d.day} · {d.date}</div>
                          {editing ? (
                            <Input
                              value={d.theme}
                              onChange={(e) => updateDay(i, { theme: e.target.value })}
                              className="mt-1 text-lg font-semibold"
                            />
                          ) : (
                            <div className="font-display text-lg font-semibold">{d.theme}</div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="rounded-full text-xs">
                            <Wallet className="mr-1 h-3 w-3" />Day {formatRs(live?.perDay[i] ?? 0)}
                          </Badge>
                          {editing && (
                            <Button size="sm" variant="outline" onClick={() => addActivity(i)} className="rounded-lg">
                              <Plus className="mr-1 h-4 w-4" />Activity
                            </Button>
                          )}
                        </div>
                      </div>

                      <ol className="space-y-3">
                        {d.activities.map((a, idx) => (
                          <li key={idx} className="rounded-xl border bg-card/50 p-4">
                            {editing ? (
                              <div className="space-y-2">
                                <div className="flex flex-wrap items-start gap-2">
                                  <Input
                                    value={a.time}
                                    onChange={(e) => updateActivity(i, idx, { time: e.target.value })}
                                    placeholder="09:00"
                                    className="w-24"
                                  />
                                  <Input
                                    value={a.title}
                                    onChange={(e) => updateActivity(i, idx, { title: e.target.value })}
                                    placeholder="Activity title"
                                    className="min-w-[160px] flex-1 font-medium"
                                  />
                                  <Input
                                    value={a.category}
                                    onChange={(e) => updateActivity(i, idx, { category: e.target.value })}
                                    placeholder="Category"
                                    className="w-32"
                                  />
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => removeActivity(i, idx)}
                                    aria-label="Remove activity"
                                    className="text-destructive hover:bg-destructive/10"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                                <Textarea
                                  rows={2}
                                  value={a.description}
                                  onChange={(e) => updateActivity(i, idx, { description: e.target.value })}
                                  placeholder="Description"
                                />
                                <div className="flex flex-wrap gap-2 text-xs">
                                  <label className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    <Input
                                      type="number" step="0.5" min="0"
                                      value={a.durationHours}
                                      onChange={(e) => updateActivity(i, idx, { durationHours: Number(e.target.value) })}
                                      className="h-8 w-20"
                                    />
                                    h
                                  </label>
                                  <label className="flex items-center gap-1">
                                    <Wallet className="h-3 w-3" />
                                    <span className="text-muted-foreground">₹</span>
                                    <Input
                                      type="number" min="0"
                                      value={a.estimatedCost}
                                      onChange={(e) => updateActivity(i, idx, { estimatedCost: Number(e.target.value) })}
                                      className="h-8 w-28"
                                    />
                                  </label>
                                </div>
                              </div>
                            ) : (
                              <div className="flex gap-4">
                                <div className="w-16 shrink-0 text-sm font-medium text-primary">{a.time}</div>
                                <div className="flex-1">
                                  <div className="flex items-start justify-between gap-3">
                                    <div className="font-medium">{a.title}</div>
                                    <Badge variant="outline" className="shrink-0">{a.category}</Badge>
                                  </div>
                                  <p className="mt-1 text-sm text-muted-foreground">{a.description}</p>
                                  <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
                                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{a.durationHours}h</span>
                                    <span className="inline-flex items-center gap-1"><Wallet className="h-3 w-3" />{a.estimatedCost === 0 ? "Free" : formatRs(a.estimatedCost)}</span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </li>
                        ))}
                      </ol>

                      {d.tips && d.tips.length > 0 && !editing && (
                        <div className="mt-4 rounded-xl bg-accent/10 p-4">
                          <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                            <Lightbulb className="h-4 w-4 text-accent" />Local tips
                          </div>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {d.tips.map((t, idx) => <li key={idx}>· {t}</li>)}
                          </ul>
                        </div>
                      )}

                      <div className="mt-4">
                        <Label className="text-xs uppercase tracking-widest text-muted-foreground">Your notes</Label>
                        <Textarea
                          rows={2}
                          value={d.notes ?? ""}
                          onChange={(e) => updateDay(i, { notes: e.target.value })}
                          placeholder="Add a personal note for this day…"
                          className="mt-1.5"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              {itinerary.packingHighlights && itinerary.packingHighlights.length > 0 && (
                <Card className="border-0 shadow-soft">
                  <CardContent className="p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <div className="font-display text-base font-semibold">Don't forget to pack</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {itinerary.packingHighlights.map((p) => (
                        <Badge key={p} variant="secondary">{p}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex justify-end pt-2">
                <Button onClick={saveAsTrip} disabled={saving} size="lg" className="rounded-xl gradient-sunset text-primary-foreground shadow-glow">
                  <Save className="mr-2 h-4 w-4" />Save as new trip
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
