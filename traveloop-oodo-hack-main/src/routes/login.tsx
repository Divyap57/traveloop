import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plane, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import heroImg from "@/assets/hero-ocean.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Traveloop" }, { name: "description", content: "Sign in to plan your next trip." }] }),
  component: LoginPage,
});

function LoginPage() {
  const nav = useNavigate();
  const [show, setShow] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Welcome back!");
    nav({ to: "/dashboard" });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <img src={heroImg} alt="Tropical island" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/70 via-primary/30 to-accent/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-primary-foreground">
          <Link to="/login" className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/20 backdrop-blur"><Plane className="h-4 w-4 -rotate-45" /></span>
            Traveloop
          </Link>
          <h2 className="mt-8 max-w-md font-display text-4xl font-semibold leading-tight">Plan beautifully. Travel boldly.</h2>
          <p className="mt-3 max-w-md text-sm opacity-90">From dreamy itineraries to budget tracking — everything you need for the trip of a lifetime.</p>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <Link to="/login" className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-ocean"><Plane className="h-4 w-4 -rotate-45 text-primary-foreground" /></span>
            <span className="font-display text-xl font-semibold">Traveloop</span>
          </Link>
          <div className="rounded-3xl border bg-card/80 p-8 shadow-elegant backdrop-blur">
            <h1 className="font-display text-3xl font-semibold">Welcome back</h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to continue planning.</p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required defaultValue="alex@traveloop.com" className="mt-2 h-11 rounded-xl" />
              </div>
              <div>
                <div className="flex items-center justify-between"><Label htmlFor="pw">Password</Label>
                  <button type="button" className="text-xs text-primary hover:underline" onClick={() => toast("Reset link sent")}>Forgot?</button>
                </div>
                <div className="relative mt-2">
                  <Input id="pw" type={show ? "text" : "password"} required defaultValue="traveloop" className="h-11 rounded-xl pr-10" />
                  <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-label="Toggle password">
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" className="h-11 w-full rounded-xl">Sign in</Button>

              <div className="relative my-2 text-center text-xs text-muted-foreground">
                <span className="bg-card px-2 relative z-10">or continue with</span>
                <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-border" />
              </div>
              <Button type="button" variant="outline" className="h-11 w-full rounded-xl" onClick={() => { toast.success("Signed in with Google"); nav({ to: "/dashboard" }); }}>
                <svg viewBox="0 0 24 24" className="mr-2 h-4 w-4"><path fill="#EA4335" d="M12 11v3.2h4.5c-.2 1.2-1.4 3.5-4.5 3.5-2.7 0-4.9-2.2-4.9-5s2.2-5 4.9-5c1.5 0 2.6.6 3.2 1.2l2.2-2.1C16 5.4 14.2 4.5 12 4.5 7.9 4.5 4.5 7.9 4.5 12s3.4 7.5 7.5 7.5c4.3 0 7.2-3 7.2-7.3 0-.5 0-.8-.1-1.2H12z" /></svg>
                Google
              </Button>
            </form>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              New here? <Link to="/signup" className="font-medium text-primary hover:underline">Create an account</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
