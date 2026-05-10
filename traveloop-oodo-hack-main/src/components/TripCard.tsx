import { Trip } from "@/data/mock";
import { Link } from "@tanstack/react-router";
import { Calendar, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const fmtRange = (a: string, b: string) => {
  const f = (s: string) => new Date(s).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  return `${f(a)} – ${f(b)}`;
};

export function TripCard({ trip, index = 0 }: { trip: Trip; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="group overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-elegant"
    >
      <Link to="/trips" className="block">
        <div className="relative h-48 overflow-hidden">
          <img
            src={trip.image} alt={trip.destination}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge className="border-0 bg-white/90 text-foreground backdrop-blur">{trip.type}</Badge>
          </div>
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <div className="font-display text-lg font-semibold">{trip.name}</div>
            <div className="flex items-center gap-1 text-xs opacity-90">
              <MapPin className="h-3 w-3" /> {trip.destination}, {trip.country}
            </div>
          </div>
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{fmtRange(trip.startDate, trip.endDate)}</span>
            <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{trip.travelers}</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs text-muted-foreground">Budget</div>
              <div className="font-display text-xl font-semibold">₹{trip.budget.toLocaleString("en-IN")}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Planning</div>
              <div className="text-sm font-medium">{trip.progress}%</div>
            </div>
          </div>
          <Progress value={trip.progress} className="h-1.5" />
        </div>
      </Link>
    </motion.div>
  );
}
