# Grill & Chill — Restaurant Website

A modern, mobile-first restaurant website built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Playfair Display (headings) + DM Sans (body) via `next/font/google`
- **Images**: Unsplash (via `next/image` with remote patterns)

---

## Project Structure

```
grill-and-chill/
├── app/
│   ├── layout.tsx               # Root layout (fonts, Navbar, Footer, metadata)
│   ├── globals.css              # Tailwind base + design utility classes
│   ├── page.tsx                 # Home page
│   ├── menu/page.tsx            # Menu page (filterable grid)
│   ├── about/page.tsx           # About page (story, values, team)
│   └── contact/page.tsx         # Contact & reservations page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Responsive navbar + mobile overlay
│   │   └── Footer.tsx           # Full footer
│   ├── sections/
│   │   ├── Hero.tsx             # Home hero section
│   │   ├── FeaturedDishes.tsx   # 4-dish featured grid
│   │   ├── AboutSnippet.tsx     # Home about teaser
│   │   ├── Testimonials.tsx     # Review cards
│   │   └── ReservationCTA.tsx   # Dark CTA banner
│   └── ui/
│       ├── Button.tsx           # Reusable button component
│       ├── MenuItemCard.tsx     # Menu item card
│       ├── MenuFilter.tsx       # Client-side category filter
│       ├── ReservationForm.tsx  # Controlled form with success state
│       └── MapEmbed.tsx         # SVG map with Open in Maps link
├── lib/
│   └── data.ts                  # All content: menu items, testimonials, team
├── public/images/
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
# → http://localhost:3000

# 3. Build for production
npm run build && npm start
```

No environment variables required. All data is local in `lib/data.ts`.

---

## Pages

| Route      | Description                                              |
|-----------|----------------------------------------------------------|
| `/`        | Hero, Featured Dishes, About snippet, Testimonials, CTA |
| `/menu`    | Filterable menu grid by category (All/Grill/Burgers/Drinks/Sides) |
| `/about`   | Story, principles/values, team photos                   |
| `/contact` | Reservation form, hours, contact info, SVG map          |

---

## Design Tokens

| Token         | Value                         |
|--------------|-------------------------------|
| Primary       | `#E8873A` (ember orange)      |
| Background    | `#FAF6F0` (warm cream)        |
| Dark surface  | `#111110` (deep charcoal)     |
| Body text     | `#7c7369` (warm stone)        |
| Display font  | Playfair Display 700          |
| Body font     | DM Sans 300/400/500/600       |
