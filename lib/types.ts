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

export type ActivityItem = {
  id: string;
  kind: "confirmation" | "risk" | "winback" | "fill" | "review" | "supply";
  title: string;
  detail: string;
  timeAgo: string;
};
