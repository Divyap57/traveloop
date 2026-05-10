import "@tanstack/react-start";
import { createFileRoute } from "@tanstack/react-router";
import { generateText, Output } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway";

const RequestSchema = z.object({
  destination: z.string().min(2).max(120),
  startDate: z.string().min(4).max(40),
  endDate: z.string().min(4).max(40),
  travelers: z.number().int().min(1).max(20).optional(),
  pace: z.enum(["Relaxed", "Balanced", "Packed"]).optional(),
  budget: z.enum(["Budget", "Mid-range", "Luxury"]).optional(),
  interests: z.array(z.string()).max(20).optional(),
  notes: z.string().max(800).optional(),
});

const ItinerarySchema = z.object({
  title: z.string(),
  summary: z.string(),
  days: z.array(
    z.object({
      day: z.number().int(),
      date: z.string(),
      theme: z.string(),
      activities: z.array(
        z.object({
          time: z.string(),
          title: z.string(),
          description: z.string(),
          category: z.string(),
          estimatedCost: z.number(),
          durationHours: z.number(),
        }),
      ),
      tips: z.array(z.string()).optional(),
    }),
  ),
  packingHighlights: z.array(z.string()).optional(),
  estimatedTotal: z.number(),
});

export const Route = createFileRoute("/api/generate-itinerary")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const key = process.env.LOVABLE_API_KEY;
        if (!key) {
          return new Response(JSON.stringify({ error: "Missing LOVABLE_API_KEY" }), {
            status: 500,
            headers: { "content-type": "application/json" },
          });
        }

        let parsed;
        try {
          const body = await request.json();
          parsed = RequestSchema.parse(body);
        } catch (err) {
          return new Response(
            JSON.stringify({ error: "Invalid request", details: String(err) }),
            { status: 400, headers: { "content-type": "application/json" } },
          );
        }

        const gateway = createLovableAiGatewayProvider(key);
        const model = gateway("google/gemini-3-flash-preview");

        const prompt = `Plan a detailed travel itinerary.

Destination: ${parsed.destination}
Dates: ${parsed.startDate} to ${parsed.endDate}
Travelers: ${parsed.travelers ?? 1}
Pace: ${parsed.pace ?? "Balanced"}
Budget: ${parsed.budget ?? "Mid-range"}
Interests: ${(parsed.interests ?? []).join(", ") || "general sightseeing"}
Notes: ${parsed.notes ?? "none"}

Generate a day-by-day itinerary with realistic timing, a mix of must-see sights and local favorites, and approximate per-person costs in Indian Rupees (INR/₹) as plain numbers (e.g. 2500 means ₹2,500). Include 3-5 activities per day with morning/afternoon/evening pacing. Tailor recommendations to the listed interests. estimatedTotal and every estimatedCost MUST be in INR.`;

        try {
          const { experimental_output } = await generateText({
            model,
            prompt,
            experimental_output: Output.object({ schema: ItinerarySchema }),
          });
          return Response.json(experimental_output);
        } catch (err: unknown) {
          const e = err as { statusCode?: number; message?: string };
          const status = e.statusCode === 429 ? 429 : e.statusCode === 402 ? 402 : 500;
          const message =
            status === 429
              ? "Rate limit reached — please try again in a moment."
              : status === 402
                ? "AI credits exhausted. Add credits in Settings → Workspace → Usage."
                : e.message || "Failed to generate itinerary";
          return new Response(JSON.stringify({ error: message }), {
            status,
            headers: { "content-type": "application/json" },
          });
        }
      },
    },
  },
});
