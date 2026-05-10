import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Plane, TrendingUp, Wallet, Map, Sparkles } from "lucide-react";
import { PageShell } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { trips, destinations, dailyExpenses } from "@/data/mock";
import { TripCard } from "@/components/TripCard";
import { Card, CardContent } from "@/components/ui/card";
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis } from "recharts";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Traveloop" }, { name: "description", content: "Your travel planning dashboard." }] }),
  component: DashboardPage,
});

const stats = [
  { label: "Upcoming Trips", value: "4", icon: Plane, accent: "from-primary to-primary/60" },
  { label: "Total Budget", value: "₹12,80,000", icon: Wallet, accent: "from-accent to-accent/60" },
  { label: "Countries Planned", value: "12", icon: Map, accent: "from-success to-success/60" },
  { label: "Days Traveling", value: "42", icon: TrendingUp, accent: "from-chart-4 to-chart-4/60" },
];

const quickActions = [
  { title: "Plan New Trip", desc: "Start a fresh adventure", icon: Plane, to: "/trips/new" },
  { title: "Explore Cities", desc: "Find your next stop", icon: Compass, to: "/explore" },
  { title: "Budget Tools", desc: "Track every dollar", icon: Wallet, to: "/budget" },
  { title: "Pack Smarter", desc: "Build a checklist", icon: Sparkles, to: "/packing" },
];

function DashboardPage() {
  return (
    <PageShell>
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mb-10 overflow-hidden rounded-3xl gradient-hero p-8 text-primary-foreground shadow-glow md:p-12"
      >
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
        <div className="relative max-w-2xl">
          <div className="mb-3 text-xs uppercase tracking-[0.2em] opacity-80">Sunday, May 10</div>
          <h1 className="font-display text-3xl font-semibold leading-tight md:text-5xl">
            Welcome back, Explorer.
          </h1>
          <p className="mt-3 max-w-lg text-sm opacity-90 md:text-base">
            You've got 4 trips in the works and 32 days until you board for Santorini. Let's make this one unforgettable.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-xl bg-white text-foreground hover:bg-white/90">
              <Link to="/trips/new">Plan a new trip <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl border-white/30 bg-white/10 text-primary-foreground hover:bg-white/20 hover:text-primary-foreground">
              <Link to="/explore">Explore destinations</Link>
            </Button>
          </div>
        </div>
      </motion.section>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card className="group relative overflow-hidden border-0 shadow-soft transition-shadow hover:shadow-elegant">
              <CardContent className="p-5">
                <div className={`mb-4 inline-grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${s.accent} text-primary-foreground`}>
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <div className="font-display text-2xl font-semibold">{s.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl font-semibold">Quick actions</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((q) => (
            <Link key={q.title} to={q.to}
              className="group flex items-center gap-3 rounded-2xl border bg-card p-4 transition-all hover:border-primary/30 hover:shadow-soft">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <q.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="font-medium">{q.title}</div>
                <div className="text-xs text-muted-foreground">{q.desc}</div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-display text-xl font-semibold">Recent trips</h2>
          <Button variant="ghost" asChild><Link to="/trips">View all <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trips.slice(0, 3).map((t, i) => <TripCard key={t.id} trip={t} index={i} />)}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <h2 className="mb-4 font-display text-xl font-semibold">Recommended destinations</h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {destinations.slice(0, 6).map((d, i) => (
              <motion.div key={d.id}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl">
                <img src={d.image} alt={d.city} loading="lazy" className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="font-display text-base font-semibold">{d.city}</div>
                  <div className="flex items-center justify-between text-xs opacity-90">
                    <span>{d.country}</span>
                    <span>₹{(d.cost * 80).toLocaleString("en-IN")}/day</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="mb-4 font-display text-xl font-semibold">This week's spend</h2>
          <Card className="border-0 shadow-soft">
            <CardContent className="p-5">
              <div className="mb-1 text-sm text-muted-foreground">Total</div>
              <div className="mb-4 font-display text-3xl font-semibold">₹2,16,000</div>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dailyExpenses}>
                    <defs>
                      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                    <Area type="monotone" dataKey="amount" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#g1)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </PageShell>
  );
}
