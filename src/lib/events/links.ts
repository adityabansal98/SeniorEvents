import type { EventDto } from "@/types/events";

function toGoogleCalendarDate(isoDate: string, time: string): string {
  const [y, m, d] = isoDate.split("-");
  const [hh, mm] = time.split(":");
  return `${y}${m}${d}T${hh}${mm}00`;
}

export function buildGoogleCalendarUrl(event: EventDto): string {
  const start = toGoogleCalendarDate(event.date, event.startTime);
  const endTime = event.endTime ?? addHour(event.startTime);
  const end = toGoogleCalendarDate(event.date, endTime);
  const location = event.virtualLink ?? event.location;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${start}/${end}`,
    details: event.description,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildMapsUrl(event: EventDto): string | null {
  if (event.virtualLink || event.location.toLowerCase().includes("virtual")) {
    return null;
  }
  const params = new URLSearchParams({ q: event.location });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

function addHour(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const next = (h + 1) % 24;
  return `${String(next).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
