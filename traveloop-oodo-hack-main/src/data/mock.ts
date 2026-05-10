import santorini from "@/assets/dest-santorini.jpg";
import kyoto from "@/assets/dest-kyoto.jpg";
import banff from "@/assets/dest-banff.jpg";
import marrakech from "@/assets/dest-marrakech.jpg";
import bali from "@/assets/dest-bali.jpg";
import lisbon from "@/assets/dest-lisbon.jpg";

export const destinationImages = { santorini, kyoto, banff, marrakech, bali, lisbon };

export type Trip = {
  id: string;
  name: string;
  destination: string;
  country: string;
  image: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  cities: number;
  travelers: number;
  type: "Solo" | "Family" | "Friends" | "Couple" | "Business";
  progress: number;
};

export const trips: Trip[] = [
  {
    id: "t1", name: "Greek Islands Escape", destination: "Santorini", country: "Greece",
    image: santorini, startDate: "2026-06-12", endDate: "2026-06-22",
    budget: 3800, spent: 1240, cities: 3, travelers: 2, type: "Couple", progress: 65,
  },
  {
    id: "t2", name: "Cherry Blossom Tour", destination: "Kyoto", country: "Japan",
    image: kyoto, startDate: "2026-04-02", endDate: "2026-04-14",
    budget: 5200, spent: 4900, cities: 4, travelers: 1, type: "Solo", progress: 100,
  },
  {
    id: "t3", name: "Rocky Mountain Adventure", destination: "Banff", country: "Canada",
    image: banff, startDate: "2026-08-08", endDate: "2026-08-18",
    budget: 4100, spent: 320, cities: 2, travelers: 4, type: "Friends", progress: 25,
  },
  {
    id: "t4", name: "Moroccan Souks & Sands", destination: "Marrakech", country: "Morocco",
    image: marrakech, startDate: "2026-10-20", endDate: "2026-10-30",
    budget: 2900, spent: 0, cities: 3, travelers: 2, type: "Couple", progress: 10,
  },
];

export type Destination = {
  id: string; city: string; country: string; image: string;
  popularity: number; cost: number; tags: string[];
};

export const destinations: Destination[] = [
  { id: "d1", city: "Santorini", country: "Greece", image: santorini, popularity: 96, cost: 180, tags: ["Beach", "Romantic"] },
  { id: "d2", city: "Kyoto", country: "Japan", image: kyoto, popularity: 94, cost: 160, tags: ["Culture", "Nature"] },
  { id: "d3", city: "Banff", country: "Canada", image: banff, popularity: 88, cost: 210, tags: ["Mountains", "Adventure"] },
  { id: "d4", city: "Marrakech", country: "Morocco", image: marrakech, popularity: 82, cost: 90, tags: ["Culture", "Markets"] },
  { id: "d5", city: "Bali", country: "Indonesia", image: bali, popularity: 97, cost: 110, tags: ["Beach", "Wellness"] },
  { id: "d6", city: "Lisbon", country: "Portugal", image: lisbon, popularity: 90, cost: 130, tags: ["City", "Food"] },
];

export type Activity = {
  id: string; title: string; category: string; cost: number;
  duration: string; level: "Easy" | "Medium" | "Hard"; image: string; description: string;
};

export const activities: Activity[] = [
  { id: "a1", title: "Sunset Catamaran Cruise", category: "Adventure", cost: 95, duration: "5h", level: "Easy", image: santorini, description: "Sail the caldera with dinner and drinks at sunset." },
  { id: "a2", title: "Bamboo Forest Walk", category: "Nature", cost: 0, duration: "2h", level: "Easy", image: kyoto, description: "Wander through Arashiyama's ethereal bamboo grove." },
  { id: "a3", title: "Lake Louise Canoe", category: "Adventure", cost: 120, duration: "3h", level: "Medium", image: banff, description: "Paddle a turquoise lake beneath the Rockies." },
  { id: "a4", title: "Medina Food Tour", category: "Food", cost: 65, duration: "4h", level: "Easy", image: marrakech, description: "Taste tagines, mint tea, and pastries with a local guide." },
  { id: "a5", title: "Ubud Yoga Retreat", category: "Culture", cost: 40, duration: "2h", level: "Easy", image: bali, description: "Open-air yoga overlooking jungle and rice paddies." },
  { id: "a6", title: "Tram 28 Heritage Ride", category: "Sightseeing", cost: 5, duration: "1h", level: "Easy", image: lisbon, description: "Wind through Alfama's historic neighborhoods." },
  { id: "a7", title: "Volcano Hike", category: "Adventure", cost: 75, duration: "6h", level: "Hard", image: bali, description: "Sunrise summit of Mount Batur." },
  { id: "a8", title: "Tea Ceremony", category: "Culture", cost: 35, duration: "1.5h", level: "Easy", image: kyoto, description: "Traditional matcha experience in a machiya house." },
];

export type ItineraryStop = {
  id: string; city: string; country: string; image: string;
  arrival: string; nights: number; hotel: string; activities: string[]; notes?: string;
};

export const itineraryStops: ItineraryStop[] = [
  { id: "s1", city: "Athens", country: "Greece", image: santorini, arrival: "Jun 12", nights: 2, hotel: "Plaka Boutique", activities: ["Acropolis tour", "Plaka dinner"] },
  { id: "s2", city: "Mykonos", country: "Greece", image: santorini, arrival: "Jun 14", nights: 3, hotel: "Cavo Tagoo", activities: ["Beach day", "Little Venice sunset"] },
  { id: "s3", city: "Santorini", country: "Greece", image: santorini, arrival: "Jun 17", nights: 5, hotel: "Canaves Oia", activities: ["Caldera cruise", "Wine tasting", "Oia sunset"] },
];

export const budgetBreakdown = [
  { name: "Stay", value: 1480, color: "var(--color-chart-1)" },
  { name: "Transport", value: 820, color: "var(--color-chart-2)" },
  { name: "Activities", value: 640, color: "var(--color-chart-3)" },
  { name: "Meals", value: 540, color: "var(--color-chart-4)" },
  { name: "Misc", value: 320, color: "var(--color-chart-5)" },
];

export const dailyExpenses = [
  { day: "Mon", amount: 280 }, { day: "Tue", amount: 410 },
  { day: "Wed", amount: 190 }, { day: "Thu", amount: 520 },
  { day: "Fri", amount: 360 }, { day: "Sat", amount: 640 },
  { day: "Sun", amount: 300 },
];

export type PackingItem = { id: string; name: string; category: string; packed: boolean };

export const packingItems: PackingItem[] = [
  { id: "p1", name: "Passport", category: "Documents", packed: true },
  { id: "p2", name: "Travel insurance", category: "Documents", packed: true },
  { id: "p3", name: "Boarding pass", category: "Documents", packed: false },
  { id: "p4", name: "T-shirts (5)", category: "Clothing", packed: true },
  { id: "p5", name: "Swimwear", category: "Clothing", packed: true },
  { id: "p6", name: "Light jacket", category: "Clothing", packed: false },
  { id: "p7", name: "Phone charger", category: "Electronics", packed: true },
  { id: "p8", name: "Camera", category: "Electronics", packed: false },
  { id: "p9", name: "Power adapter", category: "Electronics", packed: true },
  { id: "p10", name: "Sunscreen SPF 50", category: "Essentials", packed: true },
  { id: "p11", name: "Refillable water bottle", category: "Essentials", packed: false },
  { id: "p12", name: "First-aid kit", category: "Essentials", packed: true },
];

export type JournalEntry = { id: string; date: string; city: string; title: string; body: string; image?: string };

export const journalEntries: JournalEntry[] = [
  { id: "j1", date: "2026-06-12", city: "Athens", title: "Touchdown in Athens", body: "Landed at sunrise, grabbed a cortado at a tiny café in Plaka. The light here is unlike anywhere else.", image: santorini },
  { id: "j2", date: "2026-06-14", city: "Mykonos", title: "Wind, white walls, blue doors", body: "Spent the day wandering the chora. Got perfectly lost. Found the best gyro of my life.", image: marrakech },
  { id: "j3", date: "2026-06-17", city: "Santorini", title: "Caldera at golden hour", body: "Sailed past Red Beach and watched the sun melt into the sea. Words don't quite cover it.", image: santorini },
];
