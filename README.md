# Steward × Elegance Salon — Mockup

A clickable visual mockup for **Steward**, an AI operator for salons, framed
around a fictional high-end salon called **Elegance**.

The demo tells a story across two screens:

1. **`/`** — a client books an appointment (service → stylist → time → confirm)
2. **`/owner`** — the owner sees Steward has already handled the operational
   work behind the booking (confirmation sent, no-show risk flagged, win-back
   queued, supply reordered, calendar gap closed, an insight worth noticing)

There is no backend. All data is hardcoded in `lib/data.ts`. Booking state
lives in React.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 — go through the booking flow, hit **Confirm
booking**, then the **Owner View** CTA at the bottom (or the link in the
header). The header link is always available so you can jump back and
forth during a live demo.

```bash
npm run build && npm start
```

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 with custom design tokens in `app/globals.css`
- `framer-motion` for step transitions and card reveals
- `next/font/google` — Cormorant Garamond (serif) + Inter (sans)
- No backend, no database, no auth

## Structure

```
app/
  layout.tsx              Root layout, fonts, global Header
  page.tsx                Client booking flow
  owner/page.tsx          Owner dashboard
  globals.css             Tailwind + design tokens
components/
  ui/Header.tsx           Sticky wordmark + Owner View link
  booking/                Stepper, Service/Stylist/DateTime/Confirmation steps
  owner/                  MetricStrip, ActivityCard, InsightCard, UpcomingCard
lib/
  data.ts                 All hardcoded data
  types.ts                Shared types
```

## Design

- Warm charcoal background (`#0E0D0B`) with cream text and a single
  champagne accent (`#C8A96A`)
- Cormorant Garamond for headlines and price displays; Inter for body
  and UI
- Hairline borders, generous white space, gentle motion — calm and
  editorial rather than dashboard-busy

## Demo flow

1. Pick a service (Balayage is the demo favorite)
2. Pick a stylist (Noor — the Color Director — pairs with Balayage)
3. Pick any day and an open time (crossed-out times are unavailable)
4. Review, then **Confirm booking**
5. Tap **Owner View** to land on the dashboard where Steward has
   already booked, flagged a no-show risk, drafted a win-back, ordered
   supplies, and noticed something about Tuesdays
