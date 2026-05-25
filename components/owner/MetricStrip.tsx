"use client";

import { motion } from "framer-motion";
import { metrics } from "@/lib/data";

export function MetricStrip() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-hairline rounded-2xl overflow-hidden border border-hairline">
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 + i * 0.06 }}
          className="bg-surface p-5 sm:p-6"
        >
          <p className="eyebrow">{m.label}</p>
          <div className="mt-3 flex items-baseline gap-3">
            <p className="font-serif text-3xl sm:text-4xl tracking-tight">
              {m.value}
            </p>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-accent">
            <span
              aria-hidden
              className="inline-block w-2 h-2 rounded-sm bg-accent/70"
            />
            <span className="tracking-wide">{m.delta}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
