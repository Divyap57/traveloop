import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarIcon, ImagePlus, Wallet, X } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { addTrip } from "@/store/trips";
import { destinationImages } from "@/data/mock";

export const Route = createFileRoute("/_app/trips/new")({
  head: () => ({ meta: [{ title: "Create a Trip — Traveloop" }, { name: "description", content: "Start planning your next adventure." }] }),
  component: NewTripPage,
});

type TripType = "Solo" | "Family" | "Friends" | "Couple" | "Business";

function NewTripPage() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [destination, setDestination] = useState("");
  const [country, setCountry] = useState("");
  const [description, setDescription] = useState("");
  const [travelType, setTravelType] = useState<TripType>("Couple");
  const [start, setStart] = useState<Date | undefined>();
  const [end, setEnd] = useState<Date | undefined>();
  const [budget, setBudget] = useState([3000]);
  const [coverDataUrl, setCoverDataUrl] = useState<string | null>(null);
  const [coverName, setCoverName] = useState<string | null>(null);

  const handleFile = (file: File | null | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      toast.error("Image must be under 8MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setCoverDataUrl(typeof reader.result === "string" ? reader.result : null);
      setCoverName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Please name your trip");
    if (!start || !end) return toast.error("Pick start and end dates");
    if (end < start) return toast.error("End date must be after start date");

    const fallbackImg = Object.values(destinationImages)[Math.floor(Math.random() * 6)];
    addTrip({
      id: `user-${Date.now()}`,
      name: name.trim(),
      destination: destination.trim() || "Custom trip",
      country: country.trim() || "—",
      image: coverDataUrl ?? fallbackImg,
      startDate: format(start, "yyyy-MM-dd"),
      endDate: format(end, "yyyy-MM-dd"),
      budget: budget[0],
      spent: 0,
      cities: 1,
      travelers: travelType === "Solo" ? 1 : travelType === "Couple" ? 2 : 3,
      type: travelType,
      progress: 5,
    });
    toast.success("Trip created!", { description: description ? description : "Your new adventure is in the works." });
    nav({ to: "/trips" });
  };

  return (
    <PageShell>
      <PageHeader eyebrow="New trip" title="Plan your next adventure" description="A few quick details and we'll set up your trip." />

      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="border-0 shadow-soft">
          <CardContent className="space-y-5 p-6">
            <div>
              <Label htmlFor="name">Trip name</Label>
              <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Greek Islands Escape" className="mt-2 h-11 rounded-xl" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="dest">Destination</Label>
                <Input id="dest" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="e.g. Santorini" className="mt-2 h-11 rounded-xl" />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <Input id="country" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="e.g. Greece" className="mt-2 h-11 rounded-xl" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Start date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button type="button" variant="outline" className={cn("mt-2 h-11 w-full justify-start rounded-xl font-normal", !start && "text-muted-foreground")}>
                      <CalendarIcon className="mr-2 h-4 w-4" />{start ? format(start, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={start} onSelect={setStart} className="p-3 pointer-events-auto" /></PopoverContent>
                </Popover>
              </div>
              <div>
                <Label>End date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button type="button" variant="outline" className={cn("mt-2 h-11 w-full justify-start rounded-xl font-normal", !end && "text-muted-foreground")}>
                      <CalendarIcon className="mr-2 h-4 w-4" />{end ? format(end, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={end} onSelect={setEnd} className="p-3 pointer-events-auto" /></PopoverContent>
                </Popover>
              </div>
            </div>

            <div>
              <Label htmlFor="desc">Description</Label>
              <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What's the vibe of this trip?" className="mt-2 min-h-[110px] rounded-xl" />
            </div>

            <div>
              <Label>Travel type</Label>
              <Select value={travelType} onValueChange={(v) => setTravelType(v as TripType)}>
                <SelectTrigger className="mt-2 h-11 rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(["Solo", "Family", "Friends", "Couple", "Business"] as TripType[]).map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <Label className="inline-flex items-center gap-2"><Wallet className="h-4 w-4" />Budget</Label>
                <span className="font-display text-lg font-semibold">₹{budget[0].toLocaleString("en-IN")}</span>
              </div>
              <Slider value={budget} onValueChange={setBudget} min={500} max={20000} step={100} />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>₹500</span><span>₹20k</span></div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <Label>Cover photo</Label>
              {coverDataUrl ? (
                <div className="relative mt-2 overflow-hidden rounded-2xl">
                  <img src={coverDataUrl} alt="Cover preview" className="aspect-[4/3] w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => { setCoverDataUrl(null); setCoverName(null); }}
                    className="absolute right-2 top-2 rounded-full bg-background/90 p-1.5 shadow-soft transition hover:bg-background"
                    aria-label="Remove cover"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  {coverName && <div className="absolute bottom-2 left-2 rounded-md bg-background/85 px-2 py-1 text-xs text-foreground">{coverName}</div>}
                </div>
              ) : (
                <label className="mt-2 flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed bg-muted/40 text-center text-sm text-muted-foreground transition hover:border-primary/50 hover:bg-muted/70">
                  <ImagePlus className="h-7 w-7" />
                  <div>Drag & drop or <span className="text-primary underline">browse</span></div>
                  <div className="text-xs">JPG, PNG up to 8MB</div>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
                </label>
              )}
            </CardContent>
          </Card>
          <div className="flex gap-2">
            <Button type="button" variant="outline" className="flex-1 rounded-xl" onClick={() => nav({ to: "/trips" })}>Cancel</Button>
            <Button type="submit" className="flex-1 rounded-xl">Save trip</Button>
          </div>
        </div>
      </form>
    </PageShell>
  );
}
