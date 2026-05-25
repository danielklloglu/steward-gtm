"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { BookingDraft } from "@/lib/types";

function formatDuration(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `${h} hr` : `${h} hr ${m} min`;
}

function formatLongDate(iso: string) {
  // iso looks like 2026-05-27
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function ConfirmationStep({
  draft,
  confirmed,
}: {
  draft: BookingDraft;
  confirmed: boolean;
}) {
  const { service, stylist, date, time } = draft;
  if (!service || !stylist || !date || !time) {
    return null;
  }

  return (
    <div>
      <div className="text-center mb-10 sm:mb-12">
        <p className="eyebrow mb-4">
          {confirmed ? "Confirmed" : "Step Four"}
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl tracking-tight">
          {confirmed ? (
            <>
              Your appointment is{" "}
              <span className="gold-gradient-text italic">set.</span>
            </>
          ) : (
            <>Please review.</>
          )}
        </h2>
        {!confirmed && (
          <p className="mt-3 text-muted text-sm sm:text-base">
            One last look before we lock it in.
          </p>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative rounded-2xl border border-hairline bg-surface overflow-hidden"
      >
        {confirmed && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
          />
        )}

        <div className="p-6 sm:p-10">
          <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-hairline">
            <div className="min-w-0">
              <p className="eyebrow mb-1.5">Service</p>
              <p className="font-serif text-2xl sm:text-3xl truncate">
                {service.name}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-serif text-2xl sm:text-3xl text-accent-soft">
                ${service.price}
              </p>
              <p className="text-[11px] tracking-[0.18em] uppercase text-muted mt-1">
                {formatDuration(service.durationMin)}
              </p>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10">
            <div>
              <dt className="eyebrow mb-1.5">Stylist</dt>
              <dd className="font-serif text-xl">{stylist.name}</dd>
              <dd className="text-sm text-muted mt-0.5">{stylist.title}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1.5">When</dt>
              <dd className="font-serif text-xl">{formatLongDate(date)}</dd>
              <dd className="text-sm text-muted mt-0.5">{time}</dd>
            </div>
          </dl>

          {confirmed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="mt-7 pt-5 border-t border-hairline"
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                <div>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    A confirmation has been sent. We&rsquo;ll see you on{" "}
                    {formatLongDate(date).split(",")[0]}.
                  </p>
                  <p className="text-xs text-muted mt-1.5">
                    Need to change something? Reply to the confirmation, or
                    call us at{" "}
                    <span className="text-foreground/80">(212) 555&ndash;0140</span>.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {confirmed && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="mt-10 text-center"
        >
          <p className="eyebrow mb-3">Demo</p>
          <Link
            href="/owner"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-soft transition-colors"
          >
            View what Steward did for the owner
            <span aria-hidden>→</span>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
