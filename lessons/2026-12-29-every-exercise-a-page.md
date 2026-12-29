# Every exercise has a page (29 Dec 2026)

2,038 exercises per language (578 before). The app has 2,113: second takes of the same exercise and near-identical ones
share a page, and their names are on it under "also called".

## Mistakes

- The hub listed every exercise by name. With all of them it was 352 KB. It now shows the 18 best-known per muscle and a
  link to the rest, and the search reads its own index (`go-img/exercises/find.*.json`) when somebody uses the field.
- I first tested the search on a plain local server. Pages name the live address, so the index came from the live site,
  where it did not exist yet. Serve the folder with that address rewritten to the local one.
- 2038 without a separator reads like a year. English counts go through `many()`.
- A review of 40 pages found machine kickbacks with advice about the elbows and hangs with advice about rows: the app
  guessed the mistakes from the muscle. Reading all 2,113 assignments at once took ten minutes and found 250 more.
- 'آلة' (machine) lost its first two letters as if they were the article, and found 297 unrelated moves. Test a search
  with the words of every filter, in both languages.

## Rules

- mohamedgado.com may hold 18,000 files (`cf-limits.mjs` in portfolio-v1); this library takes about 10,000 of them.
  Movements are packed with their variants for that reason. Count before adding a file per exercise.
- An address that was live stays: `_published` in the app's `tool/site_exercises.dart` keeps the old misspelled ones.
