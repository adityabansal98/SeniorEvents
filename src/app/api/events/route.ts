import { NextRequest, NextResponse } from "next/server";
import { fetchEvents } from "@/lib/events/queries";
import { parseEventsQuery } from "@/lib/events/validation";
import type { ApiErrorResponse, EventsListResponse } from "@/types/events";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const parsed = parseEventsQuery(request.nextUrl.searchParams);

    if (!parsed.success) {
      const body: ApiErrorResponse = {
        error: "Invalid query parameters",
        details: parsed.error,
      };
      return NextResponse.json(body, { status: 400 });
    }

    const { events, filters } = await fetchEvents(parsed.data);

    const response: EventsListResponse = {
      events,
      meta: {
        count: events.length,
        filters,
      },
    };

    return NextResponse.json(response, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[GET /api/events]", error);

    const body: ApiErrorResponse = {
      error: "Failed to fetch events",
      details:
        process.env.NODE_ENV === "development" && error instanceof Error
          ? error.message
          : undefined,
    };

    return NextResponse.json(body, { status: 500 });
  }
}
