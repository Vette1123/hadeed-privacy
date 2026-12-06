# Feature pages: depth for "Crawled, not indexed"

## What

Google crawled `/projects/hadeed/features` and `gym-workout-log` on mohamedgado.com and left them out of the index. The pages were technically clean (200, self-canonical, `index, follow`) and not near-copies (sibling overlap is 6-37%). They were thin: 270-454 words inside `<main>` in English.

Every feature now has `how` (an ordered "How it works" list), 3 `sections` (who it's for, a real walk-through, limits) and 6-8 FAQs, in English and Arabic. The hub has a 3-paragraph intro. English pages went to 714-892 words in `<main>`, Arabic pages to 551-670. `slug`, `title`, `description`, `h1` and `lede` are unchanged, so Search Console keeps tracking the same titles.

`scripts/features.test.mjs` enforces a floor of 700 words for English and 550 for Arabic. It failed before the content was written and passes after.

## Mistakes

- Whole-page word counts (2,400+) hid the thin bodies, because nav, footer and JSON-LD padded them. Only `<main>` text says whether a page is thin.

## What worked

- Every new claim was checked against `store/metadata/android/en-US/full_description.txt` (Wear OS, sixteen languages, RPE/RIR, estimated 1RM). Screens that are in the app but not in the listing (progression schemes, AI plan) were left out.

## Rules

- A "Crawled, not indexed" page that is technically clean needs words in `<main>`, not tags.
- Arabic runs about 25% shorter per idea, so its floor is lower (550 against 700 for English).
