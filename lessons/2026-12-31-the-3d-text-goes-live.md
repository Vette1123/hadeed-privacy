# The 3D text goes live

**What.** Hadeed 1.17.0 reached the App Store on 31 December, so the draft that waited for it (#10) is merged: every
feature page and both app pages say each exercise has a 3D figure, with new pictures.

**Mistakes.**
- The draft changed 34 lines and missed one Arabic sentence on the offline page ("برسومها المتحركة"). Its English twin
  was changed. The reviewer found it; a test looks for the old words in both languages now.
- The draft stopped merging after two days: main added links to the same generated cards.

**What worked.** For a conflict in a generated page: take either side, run `build-features.mjs`, then `--check`.

**Rules.** When a phrase is replaced across the site, the old phrase goes into a test, in Arabic and in English.
