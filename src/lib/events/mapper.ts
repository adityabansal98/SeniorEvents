import type { Event, EventOnCategory } from "@prisma/client";
import { CATEGORY_LABELS, ORGANIZATION_LABELS } from "@/lib/events/constants";
import type { EventDto } from "@/types/events";

export type EventWithCategories = Event & {
  categories: EventOnCategory[];
};

export function toEventDto(event: EventWithCategories): EventDto {
  const categories = event.categories.map((c) => c.category);
  return {
    id: event.id,
    title: event.title,
    description: event.description,
    organizationSource: event.organizationSource,
    organizationLabel: ORGANIZATION_LABELS[event.organizationSource],
    date: event.date.toISOString().slice(0, 10),
    startTime: event.startTime,
    endTime: event.endTime,
    location: event.location,
    locationCity: event.locationCity,
    roomNumber: event.roomNumber,
    virtualLink: event.virtualLink,
    costType: event.costType,
    costDetail: event.costDetail,
    categories,
    categoryLabels: categories.map((c) => CATEGORY_LABELS[c]),
  };
}
