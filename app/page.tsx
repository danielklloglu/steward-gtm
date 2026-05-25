"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Stepper } from "@/components/booking/Stepper";
import { ServiceStep } from "@/components/booking/ServiceStep";
import { StylistStep } from "@/components/booking/StylistStep";
import { DateTimeStep } from "@/components/booking/DateTimeStep";
import { ConfirmationStep } from "@/components/booking/ConfirmationStep";
import type { BookingDraft, Service, Stylist } from "@/lib/types";

const ctaCopy = [
  { idle: "Select a service", ready: "Continue" },
  { idle: "Choose a stylist", ready: "Continue" },
  { idle: "Pick a date and time", ready: "Continue" },
  { idle: "Confirm booking", ready: "Confirm booking" },
];

function shortDate(iso: string | null) {
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [draft, setDraft] = useState<BookingDraft>({
    service: null,
    stylist: null,
    date: null,
    time: null,
  });

  const canAdvance =
    (step === 0 && !!draft.service) ||
    (step === 1 && !!draft.stylist) ||
    (step === 2 && !!draft.date && !!draft.time) ||
    step === 3;

  function next() {
    if (!canAdvance) return;
    if (step === 3) {
      setConfirmed(true);
      return;
    }
    if (step < 3) setStep(step + 1);
  }
  function back() {
    if (step > 0) setStep(step - 1);
  }
  function jumpTo(i: number) {
    if (i < step && !confirmed) setStep(i);
  }
  function startOver() {
    setConfirmed(false);
    setStep(0);
    setDraft({ service: null, stylist: null, date: null, time: null });
  }

  const summaryBits = [
    draft.service?.name,
    draft.stylist?.name,
    draft.date && draft.time ? `${shortDate(draft.date)} · ${draft.time}` : null,
  ].filter(Boolean) as string[];

  return (
    <div className="flex-1 flex flex-col">
      <section className="px-6 sm:px-10 pt-12 sm:pt-20 pb-3">
        <Stepper current={step} onJump={confirmed ? undefined : jumpTo} />
      </section>

      <section className="px-6 sm:px-10 pb-6 min-h-[28px]">
        <div className="mx-auto max-w-3xl w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            {summaryBits.length > 0 && !confirmed && (
              <motion.p
                key={summaryBits.join("|")}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="text-[12px] tracking-[0.14em] uppercase text-muted text-center"
              >
                {summaryBits.map((b, i) => (
                  <span key={b}>
                    {i > 0 && <span className="mx-3 text-accent-dim">·</span>}
                    <span
                      className={
                        i === summaryBits.length - 1 ? "text-foreground/80" : ""
                      }
                    >
                      {b}
                    </span>
                  </span>
                ))}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="flex-1 px-6 sm:px-10 pb-40">
        <div className="mx-auto max-w-3xl w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={confirmed ? "confirmed" : step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {step === 0 && (
                <ServiceStep
                  selectedId={draft.service?.id ?? null}
                  onSelect={(service) => setDraft((d) => ({ ...d, service }))}
                />
              )}
              {step === 1 && (
                <StylistStep
                  selectedId={draft.stylist?.id ?? null}
                  onSelect={(stylist) => setDraft((d) => ({ ...d, stylist }))}
                />
              )}
              {step === 2 && (
                <DateTimeStep
                  selectedDate={draft.date}
                  selectedTime={draft.time}
                  onPickDate={(date) =>
                    setDraft((d) => ({ ...d, date, time: null }))
                  }
                  onPickTime={(time) => setDraft((d) => ({ ...d, time }))}
                />
              )}
              {step === 3 && (
                <ConfirmationStep draft={draft} confirmed={confirmed} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <div className="sticky bottom-0 z-30 border-t border-hairline bg-background/95 backdrop-blur-xl">
        <div className="mx-auto max-w-3xl px-6 sm:px-10 h-20 flex items-center justify-between gap-4">
          {confirmed ? (
            <>
              <button
                type="button"
                onClick={startOver}
                className="text-sm text-muted hover:text-foreground transition-colors"
              >
                ← Book another
              </button>
              <Link
                href="/owner"
                className="group px-7 py-3 rounded-full text-sm tracking-[0.18em] uppercase bg-accent text-background hover:bg-accent-soft transition-all duration-300"
              >
                Owner View
              </Link>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={back}
                disabled={step === 0}
                className="text-sm text-muted hover:text-foreground transition-colors disabled:opacity-30 disabled:hover:text-muted"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={next}
                disabled={!canAdvance}
                aria-disabled={!canAdvance}
                className={`group relative px-7 py-3 rounded-full text-sm tracking-[0.18em] uppercase transition-all duration-300 ${
                  canAdvance
                    ? "bg-accent text-background hover:bg-accent-soft"
                    : "bg-surface text-muted/70 cursor-not-allowed"
                }`}
              >
                {canAdvance ? ctaCopy[step].ready : ctaCopy[step].idle}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
