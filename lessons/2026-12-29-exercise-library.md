# The exercise library

2026-12-29. 1,274 pages: 573 exercises, 63 lists and a hub, in Arabic and English.

## What

The app already had the drawings, the steps and the mistakes in both languages, and none of it was on the web. The app repo exports it (`pnpm site:exercises`), `scripts/build-exercises.mjs` turns it into pages. Masareef publishes its data the same way: its pages had 117 search clicks in 28 days, against 6 in 60 days for Hadeed.

## Mistakes

- The "no equipment" list first held pull-ups, dips and box jumps: the app files them under bodyweight, and a reader at home has no bar. A list named by a promise is checked against the promise, not against the app's own category.
- The first export cropped some drawings: the box round them was too tight.
- The index was one column of 573 links on a phone, 24,000 px of it. Two columns took a third off the page.

## What worked

- Checking the 32 worst pages by data (longest name, longest word, most steps, no second muscle) at 320 px and at 200% text, instead of looking at a few that happened to be open.

## Rules

- The drawings are CC BY-SA 4.0. Every page keeps its credit line; `exercises.test.mjs` holds it.
- A new exercise in the app reaches the site with `pnpm site:exercises` there, then `node scripts/build-exercises.mjs` here.
