import type { CostType, EventCategory, OrganizationSource } from "@prisma/client";

/** Serialized event returned by GET /api/events */
export interface EventDto {
  id: string;
  title: string;
  description: string;
  organizationSource: OrganizationSource;
  organizationLabel: string;
  date: string;
  startTime: string;
  endTime: string | null;
  location: string;
  locationCity: string;
  roomNumber: string | null;
  virtualLink: string | null;
  costType: CostType;
  costDetail: string | null;
  categories: EventCategory[];
  categoryLabels: string[];
}

export interface EventsListResponse {
  events: EventDto[];
  meta: {
    count: number;
    filters: EventsQueryFilters;
  };
}

export interface EventsQueryFilters {
  category?: EventCategory | EventCategory[];
  organizationSource?: OrganizationSource | OrganizationSource[];
  locationCity?: string;
  dateFrom?: string;
  dateTo?: string;
  datePreset?: "today" | "this_week" | "next_week";
}

export interface ApiErrorResponse {
  error: string;
  details?: unknown;
}
