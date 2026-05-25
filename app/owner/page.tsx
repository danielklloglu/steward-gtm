export default function OwnerPage() {
  return (
    <section className="flex-1 flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-2xl">
        <p className="eyebrow mb-6">Steward</p>
        <h1 className="font-serif text-4xl sm:text-6xl leading-[1.05] tracking-tight">
          Your evening,{" "}
          <span className="gold-gradient-text italic">already handled.</span>
        </h1>
        <p className="mt-8 text-muted text-base sm:text-lg max-w-md mx-auto leading-relaxed">
          The owner workspace will live here.
        </p>
      </div>
    </section>
  );
}
