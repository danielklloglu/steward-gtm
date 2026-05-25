import type {
  ActivityItem,
  DaySlots,
  Service,
  Stylist,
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

export const ownerFeed: ActivityItem[] = [
  {
    id: "a1",
    kind: "confirmation",
    title: "Confirmation sent to Maya R.",
    detail:
      "Balayage with Noor · Wednesday 2:00 PM. SMS and calendar invite delivered.",
    timeAgo: "Just now",
  },
  {
    id: "a2",
    kind: "risk",
    title: "Flagged: Maya R. has a 70% no-show risk",
    detail:
      "Two recent late-cancels. Steward scheduled a personal reminder 24h ahead and a soft-confirm at 3h.",
    timeAgo: "1 min ago",
  },
  {
    id: "a3",
    kind: "fill",
    title: "Calendar gap closed",
    detail:
      "Noor had a 3-hour opening on Wednesday afternoon. This booking fills the largest empty block of the week.",
    timeAgo: "1 min ago",
  },
  {
    id: "a4",
    kind: "winback",
    title: "Win-back queued for 4 clients",
    detail:
      "Haven't booked in 8+ weeks. Personalized notes drafted, sending Friday 10 AM. Awaiting your nod.",
    timeAgo: "12 min ago",
  },
  {
    id: "a5",
    kind: "supply",
    title: "Reordered Olaplex No. 2",
    detail: "Stock would have run out next Tuesday. Arriving Thursday.",
    timeAgo: "2 hr ago",
  },
  {
    id: "a6",
    kind: "review",
    title: "Review request scheduled",
    detail:
      "Three clients from yesterday will receive a one-tap review prompt tomorrow morning.",
    timeAgo: "Earlier today",
  },
];

export const insight = {
  title: "Tuesdays are quietly underbooked.",
  body: "Color services on Tuesdays run 38% below the weekly average. Want Steward to test a midweek offer for color clients who haven't visited in 60 days?",
};

export const metrics = [
  { label: "This week's revenue", value: "$8,420", delta: "+12%" },
  { label: "Slots filled by Steward", value: "9 of 12", delta: "+3" },
  { label: "Client retention, 90-day", value: "84%", delta: "+4 pts" },
];
