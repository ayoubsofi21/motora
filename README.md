# Motora — car marketplace & live auctions (frontend)

React 19 + Vite + Tailwind CSS v4 + React Router 7. All data is mocked behind an async service layer, so a real API can replace it without touching the UI.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

**Demo account:** `demo@motora.com` / `Demo1234` (or register a new one). State lives in `localStorage`, so clear it to reset.
Append `?simulate=error` to `/cars` or a car URL to see the error states.

## Design system — editorial

Warm paper, dark brown ink and a muted oxblood accent. The cars bring the rest of the colour: each vehicle has a `tone` taken from its paint colour (`src/data/tones.js`), and immersive pages (home hero, car and lot pages) use that tone for their background. The navbar turns transparent over them.

| Token | Value | Use |
|---|---|---|
| `canvas` / `paper` | `#EDE5D8` / `#F6F1E8` | page background / raised panels |
| `ink` / `espresso` | `#2A1D16` / `#1B1310` | text, primary buttons / footer, dark bands |
| `accent` | `#9B3A2B` | bids, primary auction actions, highlights |
| `muted` / `line` | `#7B695B` / `#D6C8B5` | secondary text / hairlines |
| `live` / `success` / `warn` | `#B8432F` / `#56703F` / `#A9772A` | status |
| Tones | oxblood, ochre, rust, bone, espresso, stone, slate, olive | per-car backgrounds (`bg`, `deep`, `fg`, `muted`) |
| Type | Instrument Serif (display, italics for emphasis) · Inter (UI, 11px uppercase labels) | tabular numerals for prices and timers |
| Shape | 2px corners, hairline rules instead of boxed cards, 12-column editorial grids | |

Tokens and utilities (`label`, `display`, `container-x`) are defined in `src/index.css`.

**Smart search** (`src/lib/smartSearch.js`) turns phrases like "manual porsche under 150k" or "red coupe 2020+" into marketplace filters and shows how it read them before you submit.

## Structure

```
src/
  data/          mock vehicles, auctions, sellers, content, image helpers
  services/      api.js (async mock REST), auctionStore.js (live bids), storage.js
  context/       Auth, Store (favorites, watchlist, orders), Toast
  hooks/         useAsync, useNow (shared 1s ticker), useAuctions, useMyBids
  lib/           formatting, validation, image compression
  components/
    ui/          Button, Field (Input/Select/Textarea/Checkbox/Chip), Modal, Feedback, Misc
    layout/      Navbar, Footer, Layout + route guards
    cars/        CarCard, FilterPanel, Gallery, PhotoUploader, purchase/offer/contact modals
    auctions/    AuctionCard, Countdown, BidPanel, BidHistory
    dashboard/   DashboardLayout
  pages/         Home, Marketplace, CarDetails, Auctions, AuctionDetails, Favorites,
                 SellCar, About, Contact, NotFound, auth/*, dashboard/*
```

## Notable behaviour

- Marketplace filters, search, sort and pagination are stored in the URL, so results can be shared and the back button works.
- Auctions: countdowns, reserve status, quick bids, confirmation with buyer premium, anti-sniping (bids in the last 2 minutes extend the clock), simulated rival bidders with outbid alerts.
- Sell flow: 5 validated steps, autosaved draft, drag-and-drop photo upload with client-side compression. Published listings appear in the marketplace.
- Photos are from Unsplash's CDN. Galleries use zoomed crops of the same photo, so a listing never shows a different car.
