import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { resolveDateRange } from "@/lib/events/date-ranges";
import { toEventDto, type EventWithCategories } from "@/lib/events/mapper";
import type { ParsedEventsQuery } from "@/lib/events/validation";
import type { EventDto, EventsQueryFilters } from "@/types/events";

export async function fetchEvents(
  query: ParsedEventsQuery,
  now: Date = new Date(),
): Promise<{ events: EventDto[]; filters: EventsQueryFilters }> {
  const { from, to } = resolveDateRange(query, now);

  const where: Prisma.EventWhereInput = {};

  if (query.categories?.length) {
    where.categories = {
      some: { category: { in: query.categories } },
    };
  }

  if (query.organizationSources?.length) {
    where.organizationSource = { in: query.organizationSources };
  }

  if (query.locationCity) {
    where.locationCity = query.locationCity;
  }

  if (from || to) {
    where.date = {};
    if (from) where.date.gte = from;
    if (to) where.date.lte = to;
  }

  const rows = await prisma.event.findMany({
    where,
    include: { categories: true },
    orderBy: [{ date: "asc" }, { startTime: "asc" }],
  });

  const filters: EventsQueryFilters = {
    ...(query.categories?.length === 1
      ? { category: query.categories[0] }
      : query.categories?.length
        ? { category: query.categories }
        : {}),
    ...(query.organizationSources?.length === 1
      ? { organizationSource: query.organizationSources[0] }
      : query.organizationSources?.length
        ? { organizationSource: query.organizationSources }
        : {}),
    ...(query.locationCity ? { locationCity: query.locationCity } : {}),
    ...(query.datePreset ? { datePreset: query.datePreset } : {}),
    ...(from && !query.datePreset
      ? { dateFrom: from.toISOString().slice(0, 10) }
      : {}),
    ...(to && !query.datePreset ? { dateTo: to.toISOString().slice(0, 10) } : {}),
  };

  return {
    events: rows.map((row) => toEventDto(row as EventWithCategories)),
    filters,
  };
}
