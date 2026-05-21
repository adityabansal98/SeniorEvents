import type { EventCategory, OrganizationSource } from "@prisma/client";

export const ORGANIZATION_LABELS: Record<OrganizationSource, string> = {
  CAMBRIDGE_SENIOR_CENTER: "Cambridge Senior Center",
  CAMBRIDGE_PUBLIC_LIBRARY: "Cambridge Public Library",
  LOCAL_CULTURAL_GROUP: "Local Cultural Group",
};

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  WELLNESS_YOGA: "Wellness / Yoga",
  TECHNOLOGY_DIGITAL_LITERACY: "Technology / Digital Literacy",
  ARTS_CRAFTS: "Arts & Crafts",
  SOCIAL_SATSANG: "Social / Satsang",
  EDUCATION_LECTURE: "Education / Lecture",
  FITNESS: "Fitness",
  GAMES_RECREATION: "Games & Recreation",
  NUTRITION_COOKING: "Nutrition / Cooking",
  OTHER: "Other",
};

export const ALL_EVENT_CATEGORIES = Object.keys(
  CATEGORY_LABELS,
) as EventCategory[];

export const ALL_ORGANIZATION_SOURCES = Object.keys(
  ORGANIZATION_LABELS,
) as OrganizationSource[];
