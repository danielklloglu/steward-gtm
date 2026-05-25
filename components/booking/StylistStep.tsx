"use client";

import { motion } from "framer-motion";
import { stylists } from "@/lib/data";
import type { Stylist } from "@/lib/types";

export function StylistStep({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (s: Stylist) => void;
}) {
  return (
    <div>
      <div className="text-center mb-10 sm:mb-14">
        <p className="eyebrow mb-4">Step Two</p>
        <h2 className="font-serif text-4xl sm:text-5xl tracking-tight">
          Who would you like?
        </h2>
        <p className="mt-3 text-muted text-sm sm:text-base">
          Or let us match you — all of our stylists are exceptional.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {stylists.map((s, i) => {
          const active = s.id === selectedId;
          return (
            <motion.button
              key={s.id}
              type="button"
              onClick={() => onSelect(s)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
              className={`group relative text-left rounded-2xl border p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                active
                  ? "border-accent bg-surface-raised shadow-[0_0_0_1px_var(--accent)]"
                  : "border-hairline bg-surface hover:border-accent-dim"
              }`}
            >
              <div className="flex items-center gap-5">
                <div className="relative shrink-0">
                  <div
                    className={`h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-full flex items-center justify-center font-serif text-xl tracking-wide border transition-colors duration-300 ${
                      active
                        ? "border-accent text-accent-soft bg-background"
                        : "border-hairline text-muted bg-background group-hover:border-accent-dim group-hover:text-foreground"
                    }`}
                  >
                    {s.initials}
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="eyebrow mb-1.5">{s.title}</p>
                  <h3 className="font-serif text-xl sm:text-2xl leading-tight">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">
                    {s.specialty}
                  </p>
                  <p className="mt-2 text-[11px] tracking-[0.18em] uppercase text-muted/70">
                    {s.yearsExperience} years
                  </p>
                </div>
              </div>
              <span
                className={`pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent transition-opacity duration-300 ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
