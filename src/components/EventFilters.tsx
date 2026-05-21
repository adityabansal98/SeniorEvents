"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ALL_EVENT_CATEGORIES,
  ALL_ORGANIZATION_SOURCES,
  CATEGORY_LABELS,
  ORGANIZATION_LABELS,
} from "@/lib/events/constants";
import type { EventCategory, OrganizationSource } from "@prisma/client";

const DATE_PRESETS = [
  { value: "", label: "All dates" },
  { value: "today", label: "Today" },
  { value: "this_week", label: "This week" },
  { value: "next_week", label: "Next week" },
] as const;

function buildHref(
  base: URLSearchParams,
  updates: Record<string, string | undefined>,
): string {
  const params = new URLSearchParams(base.toString());
  for (const [key, value] of Object.entries(updates)) {
    if (!value) params.delete(key);
    else params.set(key, value);
  }
  const qs = params.toString();
  return qs ? `/?${qs}` : "/";
}

function FilterButton({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={`inline-flex min-h-12 items-center justify-center rounded-lg border-2 px-5 py-3 text-lg font-semibold no-underline focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border bg-card text-foreground hover:border-accent"
      }`}
    >
      {children}
    </Link>
  );
}

export function EventFilters() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "";
  const activeSource = searchParams.get("organizationSource") ?? searchParams.get("source") ?? "";
  const activeDate = searchParams.get("datePreset") ?? "";

  return (
    <div className="space-y-8">
      <section aria-labelledby="filter-date-heading">
        <h2 id="filter-date-heading" className="mb-3 text-xl font-bold text-foreground">
          When
        </h2>
        <div className="flex flex-wrap gap-3">
          {DATE_PRESETS.map((preset) => (
            <FilterButton
              key={preset.value || "all"}
              href={buildHref(searchParams, { datePreset: preset.value || undefined })}
              active={activeDate === preset.value}
            >
              {preset.label}
            </FilterButton>
          ))}
        </div>
      </section>

      <section aria-labelledby="filter-source-heading">
        <h2 id="filter-source-heading" className="mb-3 text-xl font-bold text-foreground">
          Organization
        </h2>
        <div className="flex flex-wrap gap-3">
          <FilterButton
            href={buildHref(searchParams, { organizationSource: undefined, source: undefined })}
            active={!activeSource}
          >
            All organizations
          </FilterButton>
          {ALL_ORGANIZATION_SOURCES.map((source: OrganizationSource) => (
            <FilterButton
              key={source}
              href={buildHref(searchParams, {
                organizationSource: source,
                source: undefined,
              })}
              active={activeSource === source}
            >
              {ORGANIZATION_LABELS[source]}
            </FilterButton>
          ))}
        </div>
      </section>

      <section aria-labelledby="filter-category-heading">
        <h2 id="filter-category-heading" className="mb-3 text-xl font-bold text-foreground">
          Category
        </h2>
        <div className="flex flex-wrap gap-3">
          <FilterButton
            href={buildHref(searchParams, { category: undefined })}
            active={!activeCategory}
          >
            All categories
          </FilterButton>
          {ALL_EVENT_CATEGORIES.map((category: EventCategory) => (
            <FilterButton
              key={category}
              href={buildHref(searchParams, { category })}
              active={activeCategory === category}
            >
              {CATEGORY_LABELS[category]}
            </FilterButton>
          ))}
        </div>
      </section>
    </div>
  );
}
