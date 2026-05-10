import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";
import { PageShell, PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { budgetBreakdown, dailyExpenses } from "@/data/mock";
import {
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip,
  LineChart, Line, CartesianGrid,
} from "recharts";

export const Route = createFileRoute("/_app/budget")({
  head: () => ({ meta: [{ title: "Budget — Traveloop" }, { name: "description", content: "Track every dollar of your trip." }] }),
  component: BudgetPage,
});

const total = budgetBreakdown.reduce((a, b) => a + b.value, 0);
const trend = [
  { day: "Day 1", spend: 240 }, { day: "Day 2", spend: 320 }, { day: "Day 3", spend: 410 },
  { day: "Day 4", spend: 280 }, { day: "Day 5", spend: 510 }, { day: "Day 6", spend: 380 },
  { day: "Day 7", spend: 290 },
];

function BudgetPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Budget" title="Where your money's going" description="Plan smarter, spot overspending early, and travel further." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-soft"><CardContent className="p-5">
          <div className="text-sm text-muted-foreground">Total estimated</div>
          <div className="font-display text-3xl font-semibold">₹{total.toLocaleString("en-IN")}</div>
          <Progress value={62} className="mt-3 h-1.5" />
          <div className="mt-1 text-xs text-muted-foreground">62% of ₹6,000 budget</div>
        </CardContent></Card>
        <Card className="border-0 shadow-soft"><CardContent className="p-5">
          <div className="text-sm text-muted-foreground">Remaining</div>
          <div className="font-display text-3xl font-semibold text-success">₹2,200</div>
          <div className="mt-3 text-xs text-muted-foreground">Across 8 more days</div>
        </CardContent></Card>
        <Card className="border-0 shadow-soft"><CardContent className="p-5">
          <div className="text-sm text-muted-foreground">Average per day</div>
          <div className="font-display text-3xl font-semibold">₹345</div>
          <div className="mt-3 text-xs text-muted-foreground">↓ 8% vs last trip</div>
        </CardContent></Card>
      </div>

      <div className="mb-6 flex items-center gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-4 text-sm">
        <AlertTriangle className="h-5 w-5 text-warning-foreground" />
        <div><span className="font-medium">Heads up:</span> Day 6 is 60% over your daily target. Consider trimming activities.</div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="border-0 shadow-soft">
          <CardContent className="p-5">
            <h3 className="mb-4 font-display text-lg font-semibold">Category breakdown</h3>
            <div className="grid items-center gap-4 sm:grid-cols-2">
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={budgetBreakdown} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={3}>
                      {budgetBreakdown.map((b) => <Cell key={b.name} fill={b.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="space-y-2 text-sm">
                {budgetBreakdown.map((b) => (
                  <li key={b.name} className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: b.color }} />{b.name}</span>
                    <span className="font-medium">₹{b.value.toLocaleString("en-IN")}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-soft">
          <CardContent className="p-5">
            <h3 className="mb-4 font-display text-lg font-semibold">Spend by day of week</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyExpenses}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                  <Bar dataKey="amount" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-soft lg:col-span-2">
          <CardContent className="p-5">
            <h3 className="mb-4 font-display text-lg font-semibold">Daily expense trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                  <Line type="monotone" dataKey="spend" stroke="var(--color-accent)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
