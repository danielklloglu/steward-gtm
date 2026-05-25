import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-hairline">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-serif text-2xl tracking-wide text-foreground group-hover:text-accent-soft transition-colors">
            Elegance
          </span>
          <span className="eyebrow text-muted">Salon</span>
        </Link>

        <nav className="flex items-center gap-6 sm:gap-8">
          <Link
            href="/"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            Book
          </Link>
          <Link
            href="/owner"
            className="text-sm text-accent hover:text-accent-soft transition-colors flex items-center gap-2"
          >
            <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-accent" />
            Owner View
          </Link>
        </nav>
      </div>
    </header>
  );
}
