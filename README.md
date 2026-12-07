# Bundle Builder

A 4-step security system builder with a live review panel. React, TypeScript and Vite.

## Run it

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # state logic tests
npm run build     # type check and production build
npm run preview   # serve the production build
```

## Structure

- `src/data/catalog.json`: steps, products, prices (in cents) and starting quantities
- `src/state/`: reducer, derived values, localStorage
- `src/components/`: accordion, product card, stepper, review panel

## Decisions

- `useReducer` and Context are enough here, so there is no state library.
- Quantities are stored once, per product or per variant. Cards and the review panel read the same values, so they stay in sync.
- Totals and "N selected" are calculated, never stored.
- The system is saved only when "Save my system for later" is clicked. Saved data is checked against the catalog when loaded.
- A review line names the color only when it is not the first color, or when two colors of one product are chosen.

## Assumptions

- **Pan v3 prices differ in the design.** The card shows $34.98 (was $39.98), but the review panel and total work out to $23.99 each (was $28.99). I kept both (`cardPrice` in the JSON) so the page loads like the design.
- Steps 2 to 4 are not designed, so they reuse the product card with the items shown in the review panel.
- "As low as" is the total times a fixed rate taken from the design. It is not a real financing formula.
- Shipping is not counted in the total or savings, which matches the design's numbers.
- The Sense Hub is required, so its quantity is locked.
- Step 1 is open on load at every screen size, as the brief says (the phone mock shows all steps closed).

## Limitations

- Built from screenshots of the design, so spacing, colors and type sizes are estimates.
- Images are cropped from those screenshots and are low resolution.
- The font is Figtree, a close free match.
- Icons are simple hand-drawn SVGs.
- Checkout is a placeholder. There is no backend.
