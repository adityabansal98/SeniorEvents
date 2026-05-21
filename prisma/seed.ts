import {
  CostType,
  EventCategory,
  OrganizationSource,
  PrismaClient,
} from "@prisma/client";

const prisma = new PrismaClient();

const TIMEZONE = "America/New_York";

function getEtYmd(date: Date = new Date()): string {
  return date.toLocaleDateString("en-CA", { timeZone: TIMEZONE });
}

function addDaysToYmd(ymd: string, days: number): string {
  const [year, month, day] = ymd.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

function getEtWeekday(ymd: string): number {
  const probe = new Date(`${ymd}T12:00:00.000Z`);
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "short",
  }).format(probe);
  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  return map[weekday] ?? 0;
}

/** Upcoming weekday (0=Sun) on or after today in ET */
function nextWeekdayYmd(weekday: number, from: Date = new Date()): string {
  const today = getEtYmd(from);
  const current = getEtWeekday(today);
  let delta = weekday - current;
  if (delta < 0) delta += 7;
  if (delta === 0 && weekday !== current) delta = 7;
  return addDaysToYmd(today, delta);
}

function toEventDate(isoYmd: string): Date {
  return new Date(`${isoYmd}T00:00:00.000Z`);
}

interface SeedEventInput {
  title: string;
  description: string;
  organizationSource: OrganizationSource;
  dateYmd: string;
  startTime: string;
  endTime?: string;
  location: string;
  locationCity?: string;
  roomNumber?: string;
  virtualLink?: string;
  costType?: CostType;
  costDetail?: string;
  categories: EventCategory[];
}

async function createEvent(input: SeedEventInput) {
  return prisma.event.create({
    data: {
      title: input.title,
      description: input.description,
      organizationSource: input.organizationSource,
      date: toEventDate(input.dateYmd),
      startTime: input.startTime,
      endTime: input.endTime ?? null,
      location: input.location,
      locationCity: input.locationCity ?? "Cambridge",
      roomNumber: input.roomNumber ?? null,
      virtualLink: input.virtualLink ?? null,
      costType: input.costType ?? CostType.FREE,
      costDetail: input.costDetail ?? null,
      categories: {
        create: input.categories.map((category) => ({ category })),
      },
    },
  });
}

async function main() {
  const mon = nextWeekdayYmd(1);
  const tue = nextWeekdayYmd(2);
  const wed = nextWeekdayYmd(3);
  const thu = nextWeekdayYmd(4);
  const fri = nextWeekdayYmd(5);
  const sat = nextWeekdayYmd(6);
  const nextMon = addDaysToYmd(mon, 7);
  const nextWed = addDaysToYmd(wed, 7);

  await prisma.eventOnCategory.deleteMany();
  await prisma.event.deleteMany();

  const events: SeedEventInput[] = [
    // —— Cambridge Senior Center ——
    {
      title: "Chair Yoga for Balance & Flexibility",
      description:
        "Gentle seated yoga led by a certified instructor. Chairs provided; no mat required. Ideal for beginners and those with limited mobility. Registration not required.",
      organizationSource: OrganizationSource.CAMBRIDGE_SENIOR_CENTER,
      dateYmd: mon,
      startTime: "10:00",
      endTime: "11:00",
      location: "Cambridge Senior Center, 806 Massachusetts Ave, Cambridge, MA 02139",
      roomNumber: "Activity Room A",
      categories: [EventCategory.WELLNESS_YOGA, EventCategory.FITNESS],
    },
    {
      title: "Technology Help Desk",
      description:
        "One-on-one assistance with smartphones, tablets, email, and video calls. Bring your device and questions. Volunteers from the Cambridge Public Library tech team.",
      organizationSource: OrganizationSource.CAMBRIDGE_SENIOR_CENTER,
      dateYmd: tue,
      startTime: "13:00",
      endTime: "15:00",
      location: "Cambridge Senior Center, 806 Massachusetts Ave, Cambridge, MA 02139",
      roomNumber: "Computer Lab",
      categories: [EventCategory.TECHNOLOGY_DIGITAL_LITERACY],
    },
    {
      title: "Thursday Social Coffee Hour",
      description:
        "Drop-in coffee, tea, and conversation. Light snacks provided. Meet neighbors and learn about upcoming center programs.",
      organizationSource: OrganizationSource.CAMBRIDGE_SENIOR_CENTER,
      dateYmd: thu,
      startTime: "09:30",
      endTime: "11:00",
      location: "Cambridge Senior Center, 806 Massachusetts Ave, Cambridge, MA 02139",
      roomNumber: "Main Hall",
      categories: [EventCategory.SOCIAL_SATSANG],
    },
    {
      title: "Watercolor Painting Studio",
      description:
        "Guided watercolor session for all skill levels. Materials available while supplies last. Instructor demonstrates simple landscape techniques.",
      organizationSource: OrganizationSource.CAMBRIDGE_SENIOR_CENTER,
      dateYmd: wed,
      startTime: "14:00",
      endTime: "16:00",
      location: "Cambridge Senior Center, 806 Massachusetts Ave, Cambridge, MA 02139",
      roomNumber: "Arts Studio",
      costType: CostType.PAID,
      costDetail: "$3 materials fee (waived if needed)",
      categories: [EventCategory.ARTS_CRAFTS],
    },
    {
      title: "Gentle Tai Chi in the Park (Weather Permitting)",
      description:
        "Outdoor tai chi practice focused on breathing and slow movement. Meet at the center; group walks to Joan Lorentz Park if weather is fair. Indoor backup in Activity Room B.",
      organizationSource: OrganizationSource.CAMBRIDGE_SENIOR_CENTER,
      dateYmd: fri,
      startTime: "08:30",
      endTime: "09:30",
      location: "Cambridge Senior Center, 806 Massachusetts Ave, Cambridge, MA 02139",
      categories: [EventCategory.FITNESS, EventCategory.WELLNESS_YOGA],
    },
    {
      title: "Nutrition Workshop: Heart-Healthy Eating",
      description:
        "Registered dietitian discusses low-sodium meal planning and label reading. Sample recipes and handouts included.",
      organizationSource: OrganizationSource.CAMBRIDGE_SENIOR_CENTER,
      dateYmd: nextMon,
      startTime: "11:00",
      endTime: "12:30",
      location: "Cambridge Senior Center, 806 Massachusetts Ave, Cambridge, MA 02139",
      roomNumber: "Conference Room",
      categories: [EventCategory.NUTRITION_COOKING, EventCategory.EDUCATION_LECTURE],
    },
    {
      title: "Bingo & Prize Afternoon",
      description:
        "Classic bingo with small prizes sponsored by the Friends of Cambridge Seniors. All ages 60+ welcome.",
      organizationSource: OrganizationSource.CAMBRIDGE_SENIOR_CENTER,
      dateYmd: sat,
      startTime: "13:30",
      endTime: "15:00",
      location: "Cambridge Senior Center, 806 Massachusetts Ave, Cambridge, MA 02139",
      roomNumber: "Main Hall",
      categories: [EventCategory.GAMES_RECREATION, EventCategory.SOCIAL_SATSANG],
    },

    // —— Cambridge Public Library ——
    {
      title: "Intro to Libby & eBooks",
      description:
        "Learn to borrow eBooks and audiobooks free with your library card using the Libby app. Library laptops available; bring your Cambridge Public Library card.",
      organizationSource: OrganizationSource.CAMBRIDGE_PUBLIC_LIBRARY,
      dateYmd: tue,
      startTime: "10:30",
      endTime: "12:00",
      location: "Cambridge Public Library, 449 Broadway, Cambridge, MA 02138",
      roomNumber: "Learning Lab, Lower Level",
      categories: [EventCategory.TECHNOLOGY_DIGITAL_LITERACY],
    },
    {
      title: "Author Talk: Boston Neighborhood Histories",
      description:
        "Local historian discusses immigrant communities in Cambridge and Somerville from 1945–1980. Q&A and book signing to follow.",
      organizationSource: OrganizationSource.CAMBRIDGE_PUBLIC_LIBRARY,
      dateYmd: wed,
      startTime: "18:00",
      endTime: "19:30",
      location: "Cambridge Public Library, 449 Broadway, Cambridge, MA 02138",
      roomNumber: "Lecture Hall",
      categories: [EventCategory.EDUCATION_LECTURE],
    },
    {
      title: "Large-Print Book Club",
      description:
        "Monthly discussion of this month's large-print selection. New members welcome; audiobook listeners encouraged. Ask at the reference desk for the current title.",
      organizationSource: OrganizationSource.CAMBRIDGE_PUBLIC_LIBRARY,
      dateYmd: thu,
      startTime: "14:00",
      endTime: "15:30",
      location: "Cambridge Public Library, 449 Broadway, Cambridge, MA 02138",
      roomNumber: "Community Room",
      categories: [EventCategory.EDUCATION_LECTURE, EventCategory.SOCIAL_SATSANG],
    },
    {
      title: "Knitting Circle",
      description:
        "Informal knitting and crochet group. Extra yarn and needles on hand for newcomers. No experience necessary.",
      organizationSource: OrganizationSource.CAMBRIDGE_PUBLIC_LIBRARY,
      dateYmd: fri,
      startTime: "11:00",
      endTime: "12:30",
      location: "Cambridge Public Library, 449 Broadway, Cambridge, MA 02138",
      roomNumber: "Valente Branch — Community Room",
      locationCity: "Cambridge",
      categories: [EventCategory.ARTS_CRAFTS, EventCategory.SOCIAL_SATSANG],
    },
    {
      title: "Scam Awareness for Seniors (Virtual)",
      description:
        "Library staff and Cambridge Police Community Services cover phone scams, phishing texts, and safe online banking. Join via Zoom; link emailed after registration.",
      organizationSource: OrganizationSource.CAMBRIDGE_PUBLIC_LIBRARY,
      dateYmd: nextWed,
      startTime: "13:00",
      endTime: "14:30",
      location: "Virtual — Zoom",
      virtualLink: "https://cambridge.zoom.us/j/example-scam-awareness",
      categories: [
        EventCategory.TECHNOLOGY_DIGITAL_LITERACY,
        EventCategory.EDUCATION_LECTURE,
      ],
    },

    // —— Local Cultural Groups ——
    {
      title: "South Asian Seniors' Morning Satsang & Chai",
      description:
        "Weekly gathering with devotional singing, shared stories, and chai. Conducted primarily in Hindi and Gujarati; all welcome. Hosted by Cambridge Desi Seniors Collective.",
      organizationSource: OrganizationSource.LOCAL_CULTURAL_GROUP,
      dateYmd: sat,
      startTime: "10:00",
      endTime: "12:00",
      location: "Cambridge Community Center, 5 Callender St, Cambridge, MA 02139",
      roomNumber: "Multipurpose Room",
      categories: [EventCategory.SOCIAL_SATSANG],
    },
    {
      title: "Bharatanatyam Appreciation for Beginners",
      description:
        "Introduction to classical Indian dance postures and rhythm. Seated adaptations available. Wear comfortable clothing.",
      organizationSource: OrganizationSource.LOCAL_CULTURAL_GROUP,
      dateYmd: nextMon,
      startTime: "15:00",
      endTime: "16:30",
      location: "YMCA Cambridge, 820 Massachusetts Ave, Cambridge, MA 02139",
      costType: CostType.PAID,
      costDetail: "$10 suggested donation",
      categories: [EventCategory.ARTS_CRAFTS, EventCategory.FITNESS],
    },
    {
      title: "Portuguese Conversation Table (Mesa de Conversa)",
      description:
        "Informal Portuguese-language conversation for native speakers and learners. Coffee sponsored by the East Cambridge Neighborhood Association.",
      organizationSource: OrganizationSource.LOCAL_CULTURAL_GROUP,
      dateYmd: fri,
      startTime: "15:00",
      endTime: "16:30",
      location: "East Cambridge Public Library Branch, 48 Sixth St, Cambridge, MA 02141",
      categories: [EventCategory.SOCIAL_SATSANG, EventCategory.EDUCATION_LECTURE],
    },
  ];

  for (const event of events) {
    await createEvent(event);
  }

  const count = await prisma.event.count();
  console.log(`Seeded ${count} events (ET week anchored to ${getEtYmd()})`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
