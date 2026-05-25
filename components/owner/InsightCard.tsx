"use client";

import { motion } from "framer-motion";
import { insight } from "@/lib/data";

export function InsightCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative rounded-2xl border border-accent-dim/50 bg-surface-raised p-6 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 text-accent"
            aria-hidden
          >
            <path
              d="M8 1.5l1.5 3.6 3.9.4-2.9 2.7.9 3.9L8 10l-3.4 2.1.9-3.9L2.6 5.5l3.9-.4L8 1.5z"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>
          <p className="eyebrow text-accent">Steward noticed</p>
        </div>

        <h3 className="font-serif text-2xl leading-snug">{insight.title}</h3>
        <p className="mt-3 text-sm text-muted leading-relaxed">
          {insight.body}
        </p>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            className="px-4 py-2 rounded-full text-[11px] tracking-[0.18em] uppercase bg-accent text-background hover:bg-accent-soft transition-colors"
          >
            {insight.action}
          </button>
          <button
            type="button"
            className="text-[12px] text-muted hover:text-foreground transition-colors"
          >
            Not now
          </button>
        </div>
      </div>
    </motion.section>
  );
}
