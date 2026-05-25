export default function Home() {
  return (
    <section className="flex-1 flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-2xl">
        <p className="eyebrow mb-6">An Appointment</p>
        <h1 className="font-serif text-5xl sm:text-7xl leading-[1.05] tracking-tight">
          Reserved with{" "}
          <span className="gold-gradient-text italic">care.</span>
        </h1>
        <p className="mt-8 text-muted text-base sm:text-lg max-w-md mx-auto leading-relaxed">
          The booking flow will live here. Service, stylist, time —
          a few quiet choices, then it&rsquo;s done.
        </p>
      </div>
    </section>
  );
}
