export type Service = {
  id: string;
  name: string;
  description: string;
  durationMin: number;
  price: number;
  category: "Cut" | "Color" | "Treatment" | "Styling";
};

export type Stylist = {
  id: string;
  name: string;
  title: string;
  specialty: string;
  initials: string;
  yearsExperience: number;
};

export type SlotStatus = "open" | "held" | "taken";

export type DaySlots = {
  date: string;
  weekday: string;
  dayNum: number;
  month: string;
  slots: { time: string; status: SlotStatus }[];
};

export type BookingDraft = {
  service: Service | null;
  stylist: Stylist | null;
  date: string | null;
  time: string | null;
};

export type ActivityKind =
  | "confirmation"
  | "risk"
  | "winback"
  | "fill"
  | "review"
  | "supply";

export type ActivityItem = {
  id: string;
  kind: ActivityKind;
  title: string;
  detail: string;
  timeAgo: string;
  needsNod?: boolean;
};

export type UpcomingAppt = {
  time: string;
  client: string;
  service: string;
  stylist: string;
  flag?: "first-visit" | "vip" | "review-due";
};

export type Metric = {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "flat";
};
