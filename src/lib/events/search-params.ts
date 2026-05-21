import type { ParsedEventsQuery } from "@/lib/events/validation";
import { parseEventsQuery } from "@/lib/events/validation";

export function searchParamsFromPage(
  params: Record<string, string | string[] | undefined>,
): URLSearchParams {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string") sp.set(key, value);
    else if (Array.isArray(value) && value[0]) sp.set(key, value[0]);
  }
  return sp;
}

export function parsePageQuery(
  params: Record<string, string | string[] | undefined>,
): ParsedEventsQuery | null {
  const result = parseEventsQuery(searchParamsFromPage(params));
  return result.success ? result.data : null;
}
