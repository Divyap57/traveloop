import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plane } from "lucide-react";
import { toast } from "sonner";
import heroImg from "@/assets/hero-ocean.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create account — Traveloop" }, { name: "description", content: "Create your free Traveloop account." }] }),
  component: SignupPage,
});

function SignupPage() {
  const nav = useNavigate();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Account created — let's plan something amazing.");
    nav({ to: "/dashboard" });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center p-6 sm:p-12 lg:order-1">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <Link to="/login" className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-ocean"><Plane className="h-4 w-4 -rotate-45 text-primary-foreground" /></span>
            <span className="font-display text-xl font-semibold">Traveloop</span>
          </Link>
          <div className="rounded-3xl border bg-card/80 p-8 shadow-elegant backdrop-blur">
            <h1 className="font-display text-3xl font-semibold">Start your journey</h1>
            <p className="mt-1 text-sm text-muted-foreground">Free forever. No card required.</p>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div><Label>Full name</Label><Input required placeholder="Alex Rivers" className="mt-2 h-11 rounded-xl" /></div>
              <div><Label>Email</Label><Input type="email" required placeholder="you@email.com" className="mt-2 h-11 rounded-xl" /></div>
              <div><Label>Password</Label><Input type="password" required placeholder="At least 8 characters" className="mt-2 h-11 rounded-xl" /></div>
              <Button className="h-11 w-full rounded-xl">Create account</Button>
            </form>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already a traveler? <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
            </p>
          </div>
        </motion.div>
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <img src={heroImg} alt="Tropical island" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-bl from-accent/40 via-primary/30 to-primary/70 mix-blend-multiply" />
        <div className="absolute bottom-12 left-12 right-12 text-primary-foreground">
          <h2 className="font-display text-4xl font-semibold leading-tight">Wherever you're headed,<br />we'll help you get there.</h2>
        </div>
      </div>
    </div>
  );
}
