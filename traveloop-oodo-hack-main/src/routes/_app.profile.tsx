import { createFileRoute } from "@tanstack/react-router";
import { Camera } from "lucide-react";
import { toast } from "sonner";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { destinations } from "@/data/mock";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "Profile — Traveloop" }, { name: "description", content: "Your traveler profile." }] }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Profile" title="Your traveler card" description="Update your details and saved destinations." />

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card className="border-0 shadow-soft">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <div className="relative">
              <Avatar className="h-28 w-28">
                <AvatarImage src="https://i.pravatar.cc/200?img=47" />
                <AvatarFallback>AR</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-elegant" aria-label="Change avatar">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 font-display text-xl font-semibold">Alex Rivers</div>
            <div className="text-sm text-muted-foreground">alex@traveloop.com</div>
            <div className="mt-5 grid w-full grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-xl bg-muted/50 p-2"><div className="font-display text-lg font-semibold">12</div><div className="text-muted-foreground">Trips</div></div>
              <div className="rounded-xl bg-muted/50 p-2"><div className="font-display text-lg font-semibold">28</div><div className="text-muted-foreground">Cities</div></div>
              <div className="rounded-xl bg-muted/50 p-2"><div className="font-display text-lg font-semibold">9</div><div className="text-muted-foreground">Countries</div></div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <h3 className="mb-4 font-display text-lg font-semibold">Personal details</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label>Full name</Label><Input defaultValue="Alex Rivers" className="mt-2 h-11 rounded-xl" /></div>
                <div><Label>Email</Label><Input defaultValue="alex@traveloop.com" className="mt-2 h-11 rounded-xl" /></div>
                <div><Label>Language</Label>
                  <Select defaultValue="en"><SelectTrigger className="mt-2 h-11 rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="es">Español</SelectItem><SelectItem value="fr">Français</SelectItem><SelectItem value="ja">日本語</SelectItem></SelectContent>
                  </Select>
                </div>
                <div><Label>Home city</Label><Input defaultValue="Lisbon, Portugal" className="mt-2 h-11 rounded-xl" /></div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <Button variant="outline" className="rounded-xl">Cancel</Button>
                <Button onClick={() => toast.success("Profile saved")} className="rounded-xl">Save changes</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <h3 className="mb-4 font-display text-lg font-semibold">Saved destinations</h3>
              <div className="grid gap-3 sm:grid-cols-3">
                {destinations.slice(0, 6).map((d) => (
                  <div key={d.id} className="group relative h-28 overflow-hidden rounded-xl">
                    <img src={d.image} alt={d.city} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-2 left-2 text-xs font-medium text-white">{d.city}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
