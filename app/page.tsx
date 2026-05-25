"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Stepper } from "@/components/booking/Stepper";
import { ServiceStep } from "@/components/booking/ServiceStep";
import { StylistStep } from "@/components/booking/StylistStep";
import type { BookingDraft, Service, Stylist } from "@/lib/types";

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<BookingDraft>({
    service: null,
    stylist: null,
    date: null,
    time: null,
  });

  const canAdvance =
    (step === 0 && draft.service) ||
    (step === 1 && draft.stylist) ||
    (step === 2 && draft.date && draft.time);

  function next() {
    if (canAdvance && step < 3) setStep(step + 1);
  }
  function back() {
    if (step > 0) setStep(step - 1);
  }

  function pickService(service: Service) {
    setDraft((d) => ({ ...d, service }));
  }
  function pickStylist(stylist: Stylist) {
    setDraft((d) => ({ ...d, stylist }));
  }

  return (
    <div className="flex-1 flex flex-col">
      <section className="px-6 sm:px-10 pt-10 sm:pt-16 pb-6">
        <Stepper current={step} />
      </section>

      <section className="flex-1 px-6 sm:px-10 pb-32">
        <div className="mx-auto max-w-3xl w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {step === 0 && (
                <ServiceStep
                  selectedId={draft.service?.id ?? null}
                  onSelect={pickService}
                />
              )}
              {step === 1 && (
                <StylistStep
                  selectedId={draft.stylist?.id ?? null}
                  onSelect={pickStylist}
                />
              )}
              {step === 2 && (
                <div className="text-center text-muted py-32 font-serif text-2xl">
                  Date &amp; time — coming next.
                </div>
              )}
              {step === 3 && (
                <div className="text-center text-muted py-32 font-serif text-2xl">
                  Confirmation — coming next.
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <div className="sticky bottom-0 border-t border-hairline bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-3xl px-6 sm:px-10 h-20 flex items-center justify-between">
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
            className={`group relative px-7 py-3 rounded-full text-sm tracking-[0.18em] uppercase transition-all duration-300 ${
              canAdvance
                ? "bg-accent text-background hover:bg-accent-soft"
                : "bg-surface text-muted/50 cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
