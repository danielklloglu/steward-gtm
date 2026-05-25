"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { availability } from "@/lib/data";

export function DateTimeStep({
  selectedDate,
  selectedTime,
  onPickDate,
  onPickTime,
}: {
  selectedDate: string | null;
  selectedTime: string | null;
  onPickDate: (date: string) => void;
  onPickTime: (time: string) => void;
}) {
  const firstBookable =
    availability.find((d) => d.slots.some((s) => s.status === "open")) ??
    availability[0];

  useEffect(() => {
    if (!selectedDate) onPickDate(firstBookable.date);
  }, [selectedDate, firstBookable.date, onPickDate]);

  const day =
    availability.find((d) => d.date === selectedDate) ?? firstBookable;
  const activeDate = day.date;

  return (
    <div>
      <div className="text-center mb-10 sm:mb-14">
        <p className="eyebrow mb-4">Step Three</p>
        <h2 className="font-serif text-4xl sm:text-5xl tracking-tight">
          When works for you?
        </h2>
        <p className="mt-3 text-muted text-sm sm:text-base">
          Choose a day, then a time.
        </p>
      </div>

      {/* Date strip */}
      <div className="mb-10">
        <div
          className="-mx-6 sm:-mx-10 px-6 sm:px-10 overflow-x-auto"
          style={{ scrollbarWidth: "none" }}
        >
          <div className="flex gap-2 sm:gap-3 min-w-min">
            {availability.map((d, i) => {
              const active = d.date === activeDate;
              const allTaken = d.slots.every((s) => s.status !== "open");
              return (
                <motion.button
                  key={d.date}
                  type="button"
                  disabled={allTaken}
                  onClick={() => onPickDate(d.date)}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: i * 0.03,
                    ease: "easeOut",
                  }}
                  className={`relative shrink-0 w-[68px] sm:w-[84px] py-4 rounded-2xl border text-center transition-all duration-300 ${
                    active
                      ? "border-accent bg-surface-raised"
                      : allTaken
                        ? "border-hairline bg-surface opacity-40 cursor-not-allowed"
                        : "border-hairline bg-surface hover:border-accent-dim hover:-translate-y-0.5"
                  }`}
                  aria-pressed={active}
                  aria-label={`${d.weekday} ${d.month} ${d.dayNum}${
                    allTaken ? " (fully booked)" : ""
                  }`}
                >
                  <p
                    className={`text-[10px] tracking-[0.22em] uppercase ${
                      active ? "text-accent" : "text-muted"
                    }`}
                  >
                    {d.weekday}
                  </p>
                  <p
                    className={`font-serif text-2xl sm:text-3xl mt-1 leading-none ${
                      active ? "text-foreground" : "text-foreground/80"
                    }`}
                  >
                    {d.dayNum}
                  </p>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-muted mt-1">
                    {d.month}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Time slots */}
      <div>
        <p className="eyebrow text-center mb-5">
          {day.weekday}, {day.month} {day.dayNum}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {day.slots.map((slot) => {
            const unavailable = slot.status !== "open";
            const active = !unavailable && slot.time === selectedTime;
            return (
              <button
                key={slot.time}
                type="button"
                disabled={unavailable}
                onClick={() => onPickTime(slot.time)}
                aria-pressed={active}
                aria-label={`${slot.time}${unavailable ? " — unavailable" : ""}`}
                className={`relative h-14 rounded-xl border text-sm tracking-wide transition-all duration-200 ${
                  active
                    ? "border-accent bg-accent text-background font-medium"
                    : unavailable
                      ? "border-hairline/60 bg-transparent text-muted/40 cursor-not-allowed line-through decoration-muted/30"
                      : "border-hairline bg-surface text-foreground hover:border-accent-dim hover:bg-surface-raised"
                }`}
              >
                {slot.time}
              </button>
            );
          })}
        </div>
        <p className="text-center text-[11px] tracking-[0.18em] uppercase text-muted/70 mt-6">
          Crossed-out times are unavailable
        </p>
      </div>
    </div>
  );
}
