# Protein calculator (28 Dec 2026)

## What
A third calculator page in both languages, slug `protein-calculator`: a daily range and the share per meal, plus a
table from 50 to 110 kg that needs no JavaScript. The factors are `PROTEIN_FACTORS` in `scripts/calculators.mjs`,
each from a source linked on the page. The range for losing fat (1.6 to 2.4) is our choice from two studies, not one
body's recommendation, and the page says what the 2.4 trial was.

## Mistakes
- PMC and PubMed answered the fetch tool with a captcha or a cookie wall. The Europe PMC REST API gave the
  abstracts.

## What worked
- Reading each number at its source before writing the copy.
- A test that rebuilds every table cell and quoted example from the function, seen failing with a wrong factor.

## Rules
- A health number on the site has a source that was opened, linked on the page.
- The page's range and the app's single protein target differ. Say so; do not claim they match.
- The slug list in `portfolio-v1/content/hadeed-feature-pages.json` is updated by hand on this PC.
