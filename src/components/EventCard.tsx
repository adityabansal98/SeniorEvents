import type { EventDto } from "@/types/events";
import { formatEventDate, formatTime24to12 } from "@/lib/events/format";
import { buildGoogleCalendarUrl, buildMapsUrl } from "@/lib/events/links";

interface EventCardProps {
  event: EventDto;
}

export function EventCard({ event }: EventCardProps) {
  const calendarUrl = buildGoogleCalendarUrl(event);
  const mapsUrl = buildMapsUrl(event);
  const timeLabel = event.endTime
    ? `${formatTime24to12(event.startTime)} – ${formatTime24to12(event.endTime)}`
    : formatTime24to12(event.startTime);

  const costLabel =
    event.costType === "FREE"
      ? "Free"
      : event.costDetail ?? "Paid";

  return (
    <article
      className="rounded-xl border-2 border-border bg-card p-6 shadow-sm"
      aria-labelledby={`event-title-${event.id}`}
    >
      <header className="space-y-2">
        <p className="text-base font-semibold text-accent">
          {event.organizationLabel}
        </p>
        <h2
          id={`event-title-${event.id}`}
          className="text-2xl font-bold leading-snug text-foreground"
        >
          {event.title}
        </h2>
        <p className="text-lg text-muted">
          <time dateTime={`${event.date}T${event.startTime}`}>
            {formatEventDate(event.date)} · {timeLabel}
          </time>
        </p>
      </header>

      <p className="mt-4 text-lg leading-relaxed text-foreground">
        {event.description}
      </p>

      <dl className="mt-4 space-y-2 text-lg">
        <div>
          <dt className="sr-only">Location</dt>
          <dd className="text-foreground">
            <span className="font-semibold">Where: </span>
            {event.location}
            {event.roomNumber ? ` (${event.roomNumber})` : null}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Cost</dt>
          <dd className="text-foreground">
            <span className="font-semibold">Cost: </span>
            {costLabel}
          </dd>
        </div>
      </dl>

      {event.categoryLabels.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Categories">
          {event.categoryLabels.map((label) => (
            <li
              key={label}
              className="rounded-full border border-border bg-background px-3 py-1 text-base font-medium text-foreground"
            >
              {label}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 min-w-[12rem] items-center justify-center rounded-lg bg-accent px-6 py-3 text-lg font-semibold text-accent-foreground no-underline hover:opacity-90 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Add to Google Calendar
        </a>
        {mapsUrl ? (
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 min-w-[12rem] items-center justify-center rounded-lg border-2 border-accent bg-card px-6 py-3 text-lg font-semibold text-accent no-underline hover:bg-background focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Map / Directions
          </a>
        ) : event.virtualLink ? (
          <a
            href={event.virtualLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 min-w-[12rem] items-center justify-center rounded-lg border-2 border-accent bg-card px-6 py-3 text-lg font-semibold text-accent no-underline hover:bg-background focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Join Online
          </a>
        ) : null}
      </div>
    </article>
  );
}
