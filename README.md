# Cakes and Cream: redesign concept

Unofficial homepage redesign of [cakesandcream.ng](https://cakesandcream.ng/). Not affiliated with Cakes and Cream.

## Run it

    npm install
    npm run dev   # http://localhost:3000

## Images

- Hero and occasion tiles: AI-generated (ChatGPT).
- Popular cakes and logo: taken from a screen recording of cakesandcream.ng. They belong to the business.
- Category pages: placeholders, with no real prices yet.

## Still to do

- Real cakes for the category pages (`lib/categories.ts`)
- Custom order enquiry, ordering and delivery steps, footer
- Links for Order options, Search, Account, Cart, Express, Desserts

## Change log

Newest first. Add an entry with every change.

### 30 December 2026

- Added "Popular cakes" with three cakes, and this change log.
- Added a page per occasion at `/cakes/[category]`; tiles and the Cakes menu link to them.
- New heading: "Whatever you're celebrating, we've got you covered."
- Added the occasion tiles. "Order a cake" scrolls to them.
- Menus close on an outside click or Escape.
- White background, blue headline and button, smaller cake on mobile, cleaner cake edges.
- First build: Next.js with TypeScript, slim header with a Cakes dropdown, "Cake for every occasion" hero with a rotating three-tier cake, Pause button and reduced-motion support.
