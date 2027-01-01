# Cakes and Cream: redesign concept

Unofficial homepage redesign of [cakesandcream.ng](https://cakesandcream.ng/). Not affiliated with Cakes and Cream.

## Run it

    npm install
    npm run dev   # http://localhost:3000

## Images

- Hero and occasion tiles: AI-generated (ChatGPT).
- Popular cakes: sample photos of other bakers' work, for the concept only. Replace before publishing.
- Logo: from a screen recording of cakesandcream.ng. It belongs to the business.
- `/cakes`: 24 invented sample cakes and prices with AI images (`lib/cakes.ts`).

## Still to do

- Replace the sample cakes in `lib/cakes.ts` with the real product list
- Confirm the business WhatsApp number (`components/CustomOrder.tsx`)
- Ordering and delivery steps, footer
- Links for Order options, Search, Account, Cart, Desserts

## Change log

Newest first. Add an entry with every change.

### 1 January 2027

- Filters: Occasion, Budget and a "Ready today" toggle stay in view; the other three sit under "More filters" with a count badge. Names moved inside the dropdowns; smaller controls and result count.
- Search: the icon expands into a search field. It searches cake names, occasion, kids/adults and finish on the Pick your cake page.
- Header: Search, Account and Cart are now icons, shown on mobile too. Removed the "(0)" cart count until a cart exists.
- `/cakes` is now "Pick your cake": six filters (kept in the address), a live count, removable chips, an empty state and an "Order this" WhatsApp button per cake.
- "Order a cake", the occasion tiles, the Cakes menu and Express open this page. It replaces the `/cakes/[category]` pages.

### 30 December 2026

- Added the custom order form, which opens WhatsApp with the enquiry filled in. The "Custom order" menu link goes to it.
- Popular cakes: new photos, roomier card layout, and a "See all cakes" button leading to a new `/cakes` page.
- Added "Popular cakes" with three cakes, and this change log.
- Added a page per occasion at `/cakes/[category]`; tiles and the Cakes menu link to them.
- New heading: "Whatever you're celebrating, we've got you covered."
- Added the occasion tiles. "Order a cake" scrolls to them.
- Menus close on an outside click or Escape.
- White background, blue headline and button, smaller cake on mobile, cleaner cake edges.
- First build: Next.js with TypeScript, slim header with a Cakes dropdown, "Cake for every occasion" hero with a rotating three-tier cake, Pause button and reduced-motion support.
