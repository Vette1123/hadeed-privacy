# Ramadan workout plan 2027 (31 Dec 2026)

## What
`features/ramadan-workout-plan.html` and `features/en/`, built by `scripts/ramadan-page.mjs`. The week is the 3 day
full body plan from `content/plans.json` with every exercise at 2 sets (our choice), and the app link is that plan's
link with the same cut. Linked from the plans index, the feature index, the 2 and 3 day full body plans and the
protein and calorie calculators.

**Expires:** the title and text carry 2027 and its dates. Rebuild both for Ramadan 2028.

## Mistakes
- The two strength studies read like two proofs. They have the same authors and 40 men each, so the page counts them
  as one line of evidence. Check the authors before writing "two studies".
- The store listing file in the app repo describes the Ramadan times, but the App Store still served 1.15.1 that day
  and the feature is in 1.16. A listing file is the next release, not the live one. The page says "from version 1.16".
- The volume study cut 4 sets to 3 in young footballers. Our 3 to 2 is a bigger cut, and the page says so rather than
  lending the study's result to our number.
- The build could not write the portfolio's slug list: it looks for `../portfolio-v1`, which is not beside this repo
  on this PC. The slug was added there by hand.
- A review of the first text found four claims wider than their source: "healthy adults" for studies of men only, the
  kidney finding left out of the water study, two meals said to be enough for the protein total, and an Arabic answer
  about beginners that no study backed. Put each sentence beside its abstract before publishing a health page.
- English and Arabic asked different questions in the same place. Read the two lists side by side.

## What worked
- Europe PMC's REST API gave every abstract.
- The app link is written with zlib level 0 (stored), so `--check` does not depend on the Node version's compressor.
- The test reads the built tables back and compares them with `content/plans.json`; it failed with `SETS = 3`.

## Rules
- A page with a year in its title is named in its lesson as expiring.
- A new feature-folder page is added to `portfolio-v1/content/hadeed-feature-pages.json` by hand on this PC.
