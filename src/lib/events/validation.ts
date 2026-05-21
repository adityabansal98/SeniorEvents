import { EventCategory, OrganizationSource } from "@prisma/client";
import { z } from "zod";

const eventCategorySchema = z.nativeEnum(EventCategory);
const organizationSourceSchema = z.nativeEnum(OrganizationSource);

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

function parseCommaSeparated<T extends string>(
  value: string | null,
  enumSchema: z.ZodType<T>,
): T[] | undefined {
  if (!value?.trim()) return undefined;
  const parts = value.split(",").map((s) => s.trim()).filter(Boolean);
  const parsed: T[] = [];
  for (const part of parts) {
    const result = enumSchema.safeParse(part);
    if (!result.success) {
      throw new Error(`Invalid value: ${part}`);
    }
    parsed.push(result.data);
  }
  return parsed.length > 0 ? parsed : undefined;
}

export const eventsQuerySchema = z
  .object({
    category: z.string().optional(),
    organizationSource: z.string().optional(),
    source: z.string().optional(),
    locationCity: z.string().min(1).optional(),
    dateFrom: z
      .string()
      .regex(isoDateRegex, "dateFrom must be YYYY-MM-DD")
      .optional(),
    dateTo: z
      .string()
      .regex(isoDateRegex, "dateTo must be YYYY-MM-DD")
      .optional(),
    datePreset: z.enum(["today", "this_week", "next_week"]).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.datePreset && (data.dateFrom || data.dateTo)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Use either datePreset or dateFrom/dateTo, not both",
        path: ["datePreset"],
      });
    }
    if (data.dateFrom && data.dateTo && data.dateFrom > data.dateTo) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "dateFrom must be on or before dateTo",
        path: ["dateFrom"],
      });
    }
  });

export type EventsQueryInput = z.infer<typeof eventsQuerySchema>;

export interface ParsedEventsQuery {
  categories?: EventCategory[];
  organizationSources?: OrganizationSource[];
  locationCity?: string;
  dateFrom?: Date;
  dateTo?: Date;
  datePreset?: "today" | "this_week" | "next_week";
}

export function parseEventsQuery(
  searchParams: URLSearchParams,
): { success: true; data: ParsedEventsQuery } | { success: false; error: string } {
  const raw = {
    category: searchParams.get("category") ?? undefined,
    organizationSource:
      searchParams.get("organizationSource") ??
      searchParams.get("source") ??
      undefined,
    locationCity: searchParams.get("locationCity") ?? undefined,
    dateFrom: searchParams.get("dateFrom") ?? undefined,
    dateTo: searchParams.get("dateTo") ?? undefined,
    datePreset: searchParams.get("datePreset") ?? undefined,
  };

  const validated = eventsQuerySchema.safeParse(raw);
  if (!validated.success) {
    const message = validated.error.errors.map((e) => e.message).join("; ");
    return { success: false, error: message };
  }

  try {
    const categories = raw.category
      ? parseCommaSeparated(raw.category, eventCategorySchema)
      : undefined;

    const sourceParam = raw.organizationSource;
    const organizationSources = sourceParam
      ? parseCommaSeparated(sourceParam, organizationSourceSchema)
      : undefined;

    const dateFrom = validated.data.dateFrom
      ? parseIsoDateStart(validated.data.dateFrom)
      : undefined;
    const dateTo = validated.data.dateTo
      ? parseIsoDateEnd(validated.data.dateTo)
      : undefined;

    return {
      success: true,
      data: {
        categories,
        organizationSources,
        locationCity: validated.data.locationCity,
        dateFrom,
        dateTo,
        datePreset: validated.data.datePreset,
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid query parameters";
    return { success: false, error: message };
  }
}

/** Start of calendar day in America/New_York, stored as UTC Date */
export function parseIsoDateStart(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00.000Z`);
}

/** End of calendar day (inclusive) in UTC */
export function parseIsoDateEnd(isoDate: string): Date {
  return new Date(`${isoDate}T23:59:59.999Z`);
}
