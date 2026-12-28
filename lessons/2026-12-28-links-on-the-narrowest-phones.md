# Links on the narrowest phones (28 Dec 2026)

## What

- On a phone the footer links had a 44 px minimum height and no padding, so a link that wrapped to two lines touched the next one. Two or three links read as one paragraph. They now have 11 px above and below: one line is still at least 44 px, two lines keep their gap.
- The English menu ran 2 px past its bar at 320 px. At 360 px and under the links take 8 px of side padding and 13 px text.
- Both rules are held by tests in `scripts/partials.test.mjs`, seen failing without the rule.

## Mistakes

- `min-height` was taken as spacing. It is spacing only while the label fits on one line.
- The first check covered only the Arabic page, which fits. The English labels are the longer ones here.

## Rules

- A tap target gets its height from padding, with `min-height` as the floor.
- Measure both languages: the longer one is not the same in every app.
