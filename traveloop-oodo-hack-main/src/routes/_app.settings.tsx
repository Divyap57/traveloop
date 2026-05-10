import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings — Traveloop" }, { name: "description", content: "Preferences and privacy." }] }),
  component: SettingsPage,
});

function Row({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div><div className="font-medium">{title}</div><div className="text-sm text-muted-foreground">{desc}</div></div>
      {children}
    </div>
  );
}

function SettingsPage() {
  const { theme, toggle } = useTheme();
  return (
    <PageShell>
      <PageHeader eyebrow="Settings" title="Make Traveloop yours" />

      <Card className="mb-5 border-0 shadow-soft"><CardContent className="divide-y px-6">
        <Row title="Dark mode" desc="Switch between light and dark themes."><Switch checked={theme === "dark"} onCheckedChange={toggle} /></Row>
        <Row title="Email notifications" desc="Trip reminders, deals, and updates."><Switch defaultChecked /></Row>
        <Row title="Push notifications" desc="On your device, in real time."><Switch /></Row>
        <Row title="Weekly digest" desc="A Sunday round-up of trip planning."><Switch defaultChecked /></Row>
      </CardContent></Card>

      <Card className="mb-5 border-0 shadow-soft"><CardContent className="divide-y px-6">
        <Row title="Profile visibility" desc="Allow other travelers to find your trips."><Switch defaultChecked /></Row>
        <Row title="Share analytics" desc="Help us improve Traveloop with anonymous usage data."><Switch /></Row>
      </CardContent></Card>

      <Card className="border-0 shadow-soft"><CardContent className="space-y-4 p-6">
        <div>
          <div className="font-medium text-destructive">Danger zone</div>
          <div className="text-sm text-muted-foreground">Irreversible actions on your account.</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="rounded-xl" onClick={() => toast("Signed out")}>Sign out</Button>
          <Button variant="destructive" className="rounded-xl" onClick={() => toast.error("Account deletion requested")}>Delete account</Button>
        </div>
      </CardContent></Card>
    </PageShell>
  );
}
