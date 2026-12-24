# 2026-12-24: the Play badge becomes a join button

## What
Google Play is in closed testing, so its listing is a 404 for a stranger. The badge carried a "Closed
testing" tag but still linked there: 35 taps in 30 days, all from Android, 5 emails. Every badge row now
has a "Join the test" button (`scripts/testing.mjs`) that opens the join email already written, in the
page's language. The FAQ, the policy page, the JSON-LD and `sameAs` no longer point at the listing.

## Mistakes
- The tag was treated as the fix in November; the link under it was the problem.
- The footer line was a third flex column on desktop, beside the buttons. Seen only in the 1280 shot.

## Rules
- No page links the Play listing until it is public (`scripts/testing.test.mjs`).
- Going public: put the badges back, as the comment in `scripts/testing.mjs` lists.
