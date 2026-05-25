"use client";

import { motion } from "framer-motion";
import { tomorrow } from "@/lib/data";

const flagLabel: Record<string, string> = {
  "first-visit": "First visit",
  vip: "VIP",
  "review-due": "Review due",
};

export function UpcomingCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl border border-hairline bg-surface p-6"
    >
      <div className="flex items-baseline justify-between mb-5">
        <p className="eyebrow">Tomorrow</p>
        <p className="text-[11px] text-muted/70 tabular-nums">
          {tomorrow.length} appointments
        </p>
      </div>

      <ol className="space-y-3.5">
        {tomorrow.map((a) => (
          <li
            key={`${a.time}-${a.client}`}
            className="flex items-baseline gap-4 text-sm"
          >
            <span className="font-serif text-base text-accent-soft w-[68px] shrink-0 tabular-nums">
              {a.time}
            </span>
            <span className="flex-1 min-w-0">
              <span className="block truncate text-foreground">
                {a.client}
              </span>
              <span className="block text-xs text-muted truncate">
                {a.service} · {a.stylist}
              </span>
            </span>
            {a.flag && (
              <span className="text-[10px] tracking-[0.16em] uppercase text-accent shrink-0">
                {flagLabel[a.flag]}
              </span>
            )}
          </li>
        ))}
      </ol>
    </motion.section>
  );
}
