import { Suspense } from "react";
import { EventCard } from "@/components/EventCard";
import { EventFilters } from "@/components/EventFilters";
import { fetchEvents } from "@/lib/events/queries";
import { parsePageQuery } from "@/lib/events/search-params";

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const query = parsePageQuery(params) ?? {};
  const { events, filters } = await fetchEvents(query);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          Senior Events
        </h1>
        <p className="mt-3 text-lg text-muted">
          Programs for older adults in Cambridge and Greater Boston — from the
          Senior Center, Public Library, and local community groups.
        </p>
      </header>

      <Suspense fallback={<p className="text-lg text-muted">Loading filters…</p>}>
        <EventFilters />
      </Suspense>

      <section className="mt-10" aria-labelledby="events-heading">
        <h2 id="events-heading" className="mb-6 text-2xl font-bold text-foreground">
          {events.length === 0
            ? "No events match your filters"
            : `${events.length} event${events.length === 1 ? "" : "s"}`}
        </h2>

        {events.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-border bg-card p-8 text-lg text-muted">
            <p>Try a broader date range (e.g. &quot;All dates&quot;) or clear your category filter.</p>
            {filters.datePreset && (
              <p className="mt-2">
                Currently filtered to: <strong>{filters.datePreset.replace("_", " ")}</strong>
              </p>
            )}
          </div>
        ) : (
          <ul className="space-y-8">
            {events.map((event) => (
              <li key={event.id}>
                <EventCard event={event} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
