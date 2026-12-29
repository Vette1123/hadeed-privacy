# The exercise library

2026-12-29. 1,024 pages: 453 exercises, 58 lists and a hub, in Arabic and English.

## What

The app already had the drawings, the steps and the mistakes in both languages, and none of it was on the web. The app repo exports it (`pnpm site:exercises`), `scripts/build-exercises.mjs` turns it into pages. Masareef publishes its data the same way: its pages had 117 search clicks in 28 days, against 6 in 60 days for Hadeed.

## Mistakes

- The "no equipment" list first held pull-ups, dips and box jumps: the app files them under bodyweight, and a reader at home has no bar. A list named by a promise is checked against the promise, not against the app's own category.
- The first build had 573 exercises, and 120 of them were wrong to publish: a power clean drawn as a deadlift, a pullover drawn as a fly, a "bodyweight" row that asks for a dumbbell. The app shares one drawing between many moves, and I read the count of drawings (301 for 573) without asking what it meant. A reviewer did, and a second look at every drawing found the last eight.
- Gym names were matched on any word in the name, so "Side Plank Hip Dip" was titled as a dip.
- The first export cropped some drawings: the box round them was too tight.
- The index was one column of links on a phone, 24,000 px of it. Two columns took a third off the page.

## What worked

- Checking the 32 worst pages by data (longest name, longest word, most steps, no second muscle) at 320 px and at 200% text, instead of looking at a few that happened to be open.

## Rules

- A move whose drawing shows a different movement gets no page. One that shares a drawing with a close variant says which move the figure shows (`shownInstead`).
- The drawings were CC BY-SA 4.0 and every page carried their credit. Both went the same day, when our own [3D figure](2026-12-29-figures-in-3d.md) replaced them.
- A new exercise in the app reaches the site with `pnpm site:exercises` there, then `node scripts/build-exercises.mjs` here.
