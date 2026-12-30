# Search and filters on every list

**What.** The exercise library had a search box on its front page only, and no filters. All 184 pages that list exercises now have the search and three filters (muscle, equipment, level), as the app does. A page about the chest starts on the chest. What was picked is in the address, so Back returns to it and it can be sent to somebody.

**Mistakes**
- The row of the index file changed and its name did not. A page opened before the publish would have read the new file with the old script and shown "C" for a muscle. The reviewer ran the old script on the new file to prove it. The new fields now go after the old ones.
- "Squat" on the page about the chest said "no exercise matches, clear a filter". The only filter was the page's own, and Clear put it back. A word now counts for more than the filters it was typed under.
- Hiding the lists at once for a shared link moved the foot of the page by 0.48 when the answers landed on Back. The answers' room is now kept (`.found:empty`).
- The figure was hidden on phones by CSS and still downloaded, with high priority.
- The label check compared `scrollWidth` with `clientWidth`. A `select` never reports its cut text there, so "Any equip..." passed. Measure the words with a canvas.
- The stand-in for a `select` in the tests was built with a spread, which reads a getter once and keeps the value. The page was right and the test was red.

**What worked**
- Two reviewers with different questions: one read the code, one the screenshots. Both found the widths from 861 to 1100 px, where the figure leaves the filters half a page.
- Skipping cards off the screen (`content-visibility`): the first text of a long list comes 0.3 to 0.4 s sooner at a quarter of the processor's speed. It clips the card, so the focus ring moved inside.
- No figure on phones on list pages: 763 ms of blocked time became 0 on the page about the chest.
- Sort keys made once instead of inside the comparison: the build went from 28 s to 9 s, same bytes.

**Rules**
- A data file read by a page that may already be open only gains fields at the end, or gets a new name. Run the published script on the new file.
- A message that says what to do is tried: do what it says and see that it helps.
- Hidden on a phone means not downloaded either: a `<picture>` with an empty source.
- Measure every width between two layouts, not only the phone and the desktop.
