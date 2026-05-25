import Link from "next/link";
import { ownerFeed, owner } from "@/lib/data";
import { MetricStrip } from "@/components/owner/MetricStrip";
import { ActivityCard } from "@/components/owner/ActivityCard";
import { InsightCard } from "@/components/owner/InsightCard";
import { UpcomingCard } from "@/components/owner/UpcomingCard";

export const metadata = {
  title: "Owner — Elegance Salon",
};

export default function OwnerPage() {
  const handledCount = ownerFeed.length;
  const needsNodCount = ownerFeed.filter((i) => i.needsNod).length;

  return (
    <div className="flex-1 flex flex-col">
      <section className="px-6 sm:px-10 pt-10 sm:pt-14 pb-8 sm:pb-10">
        <div className="mx-auto max-w-6xl w-full">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Steward · This evening</p>
              <h1 className="font-serif text-4xl sm:text-5xl tracking-tight leading-tight">
                {owner.salutation},{" "}
                <span className="gold-gradient-text italic">{owner.firstName}.</span>
              </h1>
              <p className="mt-3 text-muted text-sm sm:text-base max-w-xl">
                {handledCount} things handled today.{" "}
                {needsNodCount > 0 ? (
                  <>
                    <span className="text-foreground/85">
                      {needsNodCount} awaits your nod
                    </span>{" "}
                    — everything else is done.
                  </>
                ) : (
                  <>Nothing needs you right now.</>
                )}
              </p>
            </div>
            <Link
              href="/"
              className="text-sm text-muted hover:text-foreground transition-colors self-start sm:self-end"
            >
              ← Back to booking
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-10 pb-8">
        <div className="mx-auto max-w-6xl w-full">
          <MetricStrip />
        </div>
      </section>

      <section className="flex-1 px-6 sm:px-10 pb-20">
        <div className="mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2 rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
            <div className="flex items-baseline justify-between mb-6">
              <p className="eyebrow">Activity</p>
              <p className="text-[11px] text-muted/70 tracking-wide">
                Latest first
              </p>
            </div>
            <div>
              {ownerFeed.map((item, i) => (
                <ActivityCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>

          <aside className="lg:col-span-1 flex flex-col gap-6">
            <InsightCard />
            <UpcomingCard />
          </aside>
        </div>
      </section>

      <footer className="border-t border-hairline px-6 sm:px-10 py-8">
        <div className="mx-auto max-w-6xl w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.18em] uppercase text-muted">
          <p>Steward · Operator for Elegance Salon</p>
          <p>Synced 30 seconds ago</p>
        </div>
      </footer>
    </div>
  );
}
