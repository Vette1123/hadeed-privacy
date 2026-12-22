# One-rep max and calorie calculators

## What
Two new pages in both languages, each with a working calculator. The formulas in `scripts/calculators.mjs` are ported from the app (`one_rm.dart`, `nutrition.dart`), so the page and the app give the same number. Under 18 the calorie page gives no target.

## Mistakes
- `npm run build` looks for the portfolio checkout at a path that does not exist on this PC, so `content/hadeed-feature-pages.json` there is updated by hand and compared with `featureKeysJson()`.

## What worked
Reading the app's formula first. The Epley result, the rounding and the activity factors needed no decisions of their own.

## Rules
A calculator on the site uses the app's formula. A change in one changes both, and `calculators.test.mjs` holds known values.
