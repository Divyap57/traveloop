import { useSyncExternalStore } from "react";
import { trips as seedTrips, type Trip } from "@/data/mock";

export type SavedActivity = {
  time: string;
  title: string;
  description: string;
  category: string;
  estimatedCost: number;
  durationHours: number;
};
export type SavedDay = {
  day: number;
  date: string;
  theme: string;
  activities: SavedActivity[];
  tips?: string[];
  notes?: string;
};
export type SavedItinerary = {
  summary: string;
  days: SavedDay[];
  packingHighlights?: string[];
  estimatedTotal: number;
};

export type StoredTrip = Trip & { itinerary?: SavedItinerary; createdFromAI?: boolean };

const KEY = "traveloop.userTrips.v1";
const listeners = new Set<() => void>();

function readStored(): StoredTrip[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StoredTrip[]) : [];
  } catch {
    return [];
  }
}

let cache: StoredTrip[] = readStored();
let combined: StoredTrip[] = [...cache, ...seedTrips];

function writeStored(next: StoredTrip[]) {
  cache = next;
  combined = [...cache, ...seedTrips];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const getServerSnapshot = () => seedTrips as StoredTrip[];

export function useAllTrips(): StoredTrip[] {
  return useSyncExternalStore(subscribe, () => combined, getServerSnapshot);
}

export function addTrip(trip: StoredTrip) {
  writeStored([trip, ...cache]);
}
