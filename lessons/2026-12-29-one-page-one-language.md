# One page, one language

**What.** The English footer listed three Arabic links and the Arabic footer three English ones, on every one of 1,050 pages. The owner saw it before any check did. The exercise library, 1,024 pages, could only be reached from that footer.

**Mistakes**
- Marking a link `lang="ar"` was treated as enough. It helps a screen reader; the reader still meets a foreign word in an English list.
- The language check read titles and descriptions only, never the text people see.
- A thousand new pages shipped with no link in the menu and none on the install page.

**What worked**
- `scripts/one-language.mjs`: the build drops the other language from the header, and `check-site.mjs` fails on any text or label in the wrong one.
- A second reader tried the search with other words than mine: `ظهر` without `ال`, and `crunches`. Both found next to nothing.

**Rules**
- The way to the other language is the switch and hreflang, never a link in a list.
- New pages ship with their way in: the menu, the install page and the main site.
- Four menu items need less padding on a phone. Measure `scrollWidth` at 320 and 375, in both languages.
