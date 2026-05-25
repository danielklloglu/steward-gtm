"use client";

import { motion } from "framer-motion";
import type { ActivityItem, ActivityKind } from "@/lib/types";

const kindLabel: Record<ActivityKind, string> = {
  confirmation: "Confirmed",
  risk: "Watch",
  winback: "Win-back",
  fill: "Filled",
  review: "Review",
  supply: "Supply",
};

function KindGlyph({ kind }: { kind: ActivityKind }) {
  const stroke = "currentColor";
  const common = "h-4 w-4";
  switch (kind) {
    case "confirmation":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden>
          <path d="M4 10.5l4 4 8-9" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "risk":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden>
          <path d="M10 3v8" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="10" cy="14.5" r="0.9" fill={stroke} />
          <path d="M2.5 17h15L10 3 2.5 17z" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case "winback":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden>
          <path d="M3 10h12M11 6l4 4-4 4" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "fill":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden>
          <rect x="3.5" y="3.5" width="13" height="13" rx="2" stroke={stroke} strokeWidth="1.2" />
          <path d="M6.5 10.5l2.5 2.5L14 7.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "review":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden>
          <path d="M10 3l2.2 4.6 5 .7-3.6 3.5.9 5L10 14.5l-4.5 2.3.9-5L2.8 8.3l5-.7L10 3z" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case "supply":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden>
          <path d="M3 6.5l7-3 7 3v7l-7 3-7-3v-7z" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M3 6.5l7 3 7-3M10 9.5v7" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
  }
}

export function ActivityCard({
  item,
  index,
}: {
  item: ActivityItem;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
      className="group relative border-b border-hairline last:border-b-0 py-5 first:pt-0"
    >
      <div className="flex gap-4">
        <div className="shrink-0 mt-0.5">
          <div className="h-8 w-8 rounded-full border border-hairline flex items-center justify-center text-accent">
            <KindGlyph kind={item.kind} />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="eyebrow">{kindLabel[item.kind]}</p>
            <p className="text-[11px] text-muted/70 tabular-nums shrink-0">
              {item.timeAgo}
            </p>
          </div>
          <h3 className="mt-1.5 font-serif text-lg sm:text-xl leading-snug text-foreground">
            {item.title}
          </h3>
          <p className="mt-1.5 text-sm text-muted leading-relaxed">
            {item.detail}
          </p>

          {item.needsNod && (
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                className="px-3 py-1.5 rounded-full text-[11px] tracking-[0.18em] uppercase bg-accent text-background hover:bg-accent-soft transition-colors"
              >
                Approve
              </button>
              <button
                type="button"
                className="px-3 py-1.5 rounded-full text-[11px] tracking-[0.18em] uppercase border border-hairline text-muted hover:text-foreground hover:border-accent-dim transition-colors"
              >
                Edit
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
