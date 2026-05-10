import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { packingItems as seed, PackingItem } from "@/data/mock";

export const Route = createFileRoute("/_app/packing")({
  head: () => ({ meta: [{ title: "Packing List — Traveloop" }, { name: "description", content: "Pack smart, leave nothing behind." }] }),
  component: PackingPage,
});

const cats = ["Documents", "Clothing", "Electronics", "Essentials"];

function PackingPage() {
  const [items, setItems] = useState<PackingItem[]>(seed);
  const [q, setQ] = useState("");
  const [newItem, setNewItem] = useState("");
  const [activeCat, setActiveCat] = useState("Essentials");

  const filtered = useMemo(() => items.filter((i) => i.name.toLowerCase().includes(q.toLowerCase())), [items, q]);
  const packed = items.filter((i) => i.packed).length;
  const pct = Math.round((packed / items.length) * 100);

  const toggle = (id: string) => setItems((s) => s.map((x) => x.id === id ? { ...x, packed: !x.packed } : x));
  const remove = (id: string) => setItems((s) => s.filter((x) => x.id !== id));
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    setItems((s) => [...s, { id: `n${Date.now()}`, name: newItem.trim(), category: activeCat, packed: false }]);
    setNewItem("");
  };

  return (
    <PageShell>
      <PageHeader eyebrow="Packing list" title="Pack like a pro" description="Build categorized checklists you can reuse trip after trip." />

      <Card className="mb-6 border-0 shadow-soft">
        <CardContent className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="font-display text-lg font-semibold">{packed}/{items.length} packed</div>
            <span className="text-sm text-muted-foreground">{pct}% complete</span>
          </div>
          <Progress value={pct} className="h-2.5" />
        </CardContent>
      </Card>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search items…" className="h-11 rounded-xl pl-10" />
        </div>
        <form onSubmit={add} className="flex flex-1 gap-2">
          <Input value={newItem} onChange={(e) => setNewItem(e.target.value)} placeholder={`Add to ${activeCat}…`} className="h-11 rounded-xl" />
          <Button type="submit" className="rounded-xl"><Plus className="mr-1 h-4 w-4" />Add</Button>
        </form>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {cats.map((c) => {
          const list = filtered.filter((i) => i.category === c);
          return (
            <Card key={c} className="border-0 shadow-soft">
              <CardContent className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">{c}</h3>
                  <button onClick={() => setActiveCat(c)} className={`text-xs font-medium ${activeCat === c ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                    {activeCat === c ? "Adding here" : "Add here"}
                  </button>
                </div>
                <ul className="space-y-1">
                  {list.length === 0 && <li className="py-3 text-sm text-muted-foreground">Nothing here yet.</li>}
                  {list.map((it) => (
                    <li key={it.id} className="group flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted/50">
                      <Checkbox checked={it.packed} onCheckedChange={() => toggle(it.id)} />
                      <span className={`flex-1 text-sm ${it.packed ? "text-muted-foreground line-through" : ""}`}>{it.name}</span>
                      <button onClick={() => remove(it.id)} className="opacity-0 transition group-hover:opacity-100" aria-label="Remove">
                        <X className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageShell>
  );
}
