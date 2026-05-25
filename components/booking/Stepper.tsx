"use client";

const labels = ["Service", "Stylist", "Time", "Confirm"];

export function Stepper({
  current,
  onJump,
}: {
  current: number;
  onJump?: (i: number) => void;
}) {
  return (
    <nav aria-label="Booking progress" className="flex items-center justify-center gap-3 sm:gap-5">
      {labels.map((label, i) => {
        const active = i === current;
        const done = i < current;
        const clickable = done && !!onJump;
        const content = (
          <span className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                active
                  ? "bg-accent scale-150"
                  : done
                    ? "bg-accent-dim"
                    : "bg-hairline"
              }`}
            />
            <span
              className={`text-[11px] tracking-[0.22em] uppercase transition-colors duration-500 ${
                active
                  ? "text-foreground"
                  : done
                    ? "text-muted"
                    : "text-muted/60"
              }`}
            >
              {label}
            </span>
          </span>
        );
        return (
          <div key={label} className="flex items-center gap-3 sm:gap-5">
            {clickable ? (
              <button
                type="button"
                onClick={() => onJump?.(i)}
                aria-label={`Go back to ${label}`}
                aria-current={active ? "step" : undefined}
                className="px-2 py-2 -mx-2 -my-2 rounded-md hover:bg-surface transition-colors"
              >
                {content}
              </button>
            ) : (
              <span aria-current={active ? "step" : undefined} className="px-2 py-2 -mx-2 -my-2">
                {content}
              </span>
            )}
            {i < labels.length - 1 && (
              <span className="h-px w-6 sm:w-10 bg-hairline" />
            )}
          </div>
        );
      })}
    </nav>
  );
}
