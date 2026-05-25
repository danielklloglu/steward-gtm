"use client";

const labels = ["Service", "Stylist", "Time", "Confirm"];

export function Stepper({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5">
      {labels.map((label, i) => {
        const active = i === current;
        const done = i < current;
        return (
          <div key={label} className="flex items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-2">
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
            </div>
            {i < labels.length - 1 && (
              <span className="h-px w-6 sm:w-10 bg-hairline" />
            )}
          </div>
        );
      })}
    </div>
  );
}
