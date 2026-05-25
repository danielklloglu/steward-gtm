import type {
  ActivityItem,
  DaySlots,
  Metric,
  Service,
  Stylist,
  UpcomingAppt,
} from "./types";

export const services: Service[] = [
  {
    id: "womens-cut",
    name: "Women's Cut & Style",
    description: "Consultation, precision cut, finishing blowout.",
    durationMin: 75,
    price: 145,
    category: "Cut",
  },
  {
    id: "mens-cut",
    name: "Men's Cut",
    description: "Classic or contemporary, scissor and clipper work.",
    durationMin: 45,
    price: 75,
    category: "Cut",
  },
  {
    id: "single-process",
    name: "Single Process Color",
    description: "All-over color refresh or gray coverage.",
    durationMin: 90,
    price: 165,
    category: "Color",
  },
  {
    id: "balayage",
    name: "Balayage",
    description: "Freehand, sun-kissed dimension. Lived-in finish.",
    durationMin: 180,
    price: 295,
    category: "Color",
  },
  {
    id: "highlights",
    name: "Full Highlights",
    description: "Foiled luminosity from root to ends.",
    durationMin: 150,
    price: 245,
    category: "Color",
  },
  {
    id: "keratin",
    name: "Keratin Treatment",
    description: "Smoothing, anti-frizz, three-month wear.",
    durationMin: 150,
    price: 320,
    category: "Treatment",
  },
  {
    id: "blowout",
    name: "Signature Blowout",
    description: "Wash, blow-dry, polished finish.",
    durationMin: 45,
    price: 65,
    category: "Styling",
  },
];

export const stylists: Stylist[] = [
  {
    id: "amara",
    name: "Amara Lin",
    title: "Master Stylist",
    specialty: "Precision cutting & editorial styling",
    initials: "AL",
    yearsExperience: 12,
  },
  {
    id: "noor",
    name: "Noor Halabi",
    title: "Color Director",
    specialty: "Balayage, lived-in color, blondes",
    initials: "NH",
    yearsExperience: 9,
  },
  {
    id: "theo",
    name: "Theo Marchetti",
    title: "Senior Stylist",
    specialty: "Men's grooming & textured cuts",
    initials: "TM",
    yearsExperience: 7,
  },
  {
    id: "iris",
    name: "Iris Park",
    title: "Stylist",
    specialty: "Blowouts, occasion styling, keratin",
    initials: "IP",
    yearsExperience: 5,
  },
];

const weekdayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function buildAvailability(): DaySlots[] {
  // Hardcoded around a fixed reference day so layout is deterministic.
  const base = new Date(2026, 4, 25); // May 25, 2026
  const allTimes = [
    "9:30 AM",
    "10:15 AM",
    "11:00 AM",
    "12:30 PM",
    "2:00 PM",
    "3:15 PM",
    "4:00 PM",
    "5:30 PM",
  ];
  // pseudo-random but stable availability per day index
  const pattern: ("open" | "held" | "taken")[][] = [
    ["taken", "open", "open", "taken", "open", "held", "open", "open"],
    ["open", "taken", "open", "open", "open", "taken", "held", "open"],
    ["held", "open", "taken", "open", "open", "open", "taken", "open"],
    ["open", "open", "open", "taken", "held", "open", "open", "taken"],
    ["taken", "held", "open", "open", "taken", "open", "open", "open"],
    ["open", "open", "taken", "open", "open", "open", "held", "open"],
    ["open", "open", "open", "open", "taken", "open", "open", "open"],
  ];
  return pattern.map((row, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    return {
      date: iso,
      weekday: weekdayNames[d.getDay()],
      dayNum: d.getDate(),
      month: monthNames[d.getMonth()],
      slots: allTimes.map((time, j) => ({ time, status: row[j] })),
    };
  });
}

export const availability: DaySlots[] = buildAvailability();

export const owner = {
  firstName: "Lena",
  salutation: "Good evening",
};

export const ownerFeed: ActivityItem[] = [
  {
    id: "a1",
    kind: "confirmation",
    title: "Confirmation sent to Maya R.",
    detail:
      "Balayage with Noor · Wednesday, 2:00 PM. SMS and calendar invite delivered.",
    timeAgo: "Just now",
  },
  {
    id: "a2",
    kind: "risk",
    title: "Maya R. flagged — 70% no-show risk",
    detail:
      "Two late-cancels in the last 90 days. Steward scheduled a personal reminder 24h ahead and a soft-confirm at 3h.",
    timeAgo: "1 min ago",
  },
  {
    id: "a3",
    kind: "fill",
    title: "Calendar gap closed",
    detail:
      "Noor had a 3-hour opening Wednesday afternoon. This booking filled the largest empty block of the week.",
    timeAgo: "1 min ago",
  },
  {
    id: "a4",
    kind: "winback",
    title: "Win-back drafted for 4 clients",
    detail:
      "Haven't booked in 8+ weeks. Personal notes ready, scheduled for Friday 10 AM — pending your nod.",
    timeAgo: "12 min ago",
    needsNod: true,
  },
  {
    id: "a5",
    kind: "supply",
    title: "Reordered Olaplex No. 2",
    detail: "Stock would have run out Tuesday. Arriving Thursday.",
    timeAgo: "2 hr ago",
  },
  {
    id: "a6",
    kind: "review",
    title: "Review requests scheduled",
    detail:
      "Three clients from yesterday will receive a one-tap review prompt tomorrow morning.",
    timeAgo: "Earlier today",
  },
];

export const insight = {
  title: "Tuesdays are quietly underbooked.",
  body: "Color services on Tuesdays run 38% below the weekly average. A midweek offer for color clients who haven't visited in 60 days could fill 4–6 chairs.",
  action: "Let Steward draft it",
};

export const metrics: Metric[] = [
  {
    label: "This week's revenue",
    value: "$8,420",
    delta: "+12% vs. last week",
    trend: "up",
  },
  {
    label: "Slots filled by Steward",
    value: "9 of 12",
    delta: "3 previously empty",
    trend: "up",
  },
  {
    label: "Client retention, 90-day",
    value: "84%",
    delta: "+4 pts this month",
    trend: "up",
  },
];

export const tomorrow: UpcomingAppt[] = [
  {
    time: "9:30 AM",
    client: "Eleanor Vance",
    service: "Signature Blowout",
    stylist: "Iris",
    flag: "vip",
  },
  {
    time: "10:30 AM",
    client: "Priya Shah",
    service: "Single Process Color",
    stylist: "Noor",
  },
  {
    time: "12:30 PM",
    client: "James Okafor",
    service: "Men's Cut",
    stylist: "Theo",
    flag: "first-visit",
  },
  {
    time: "2:00 PM",
    client: "Maya Reyes",
    service: "Balayage",
    stylist: "Noor",
  },
  {
    time: "4:00 PM",
    client: "Sofia Larsen",
    service: "Keratin Treatment",
    stylist: "Amara",
    flag: "review-due",
  },
];
