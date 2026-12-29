# The exercise library in 3D (29 Dec 2026)

578 exercises per language (453 before) show the app's own 3D figure instead of a line drawing: a still
in the page, and a viewer that moves and turns it, fetched only when a figure comes near the screen or is pointed at.

## Mistakes

- The viewer was finished and the pages built before anybody opened one. Nothing moved: compiled Dart ends without
  a semicolon, so the viewer joined behind it was called as a function. No test runs a browser; open a page.
- 183 small pictures would have kept the name of an old drawing. The site caches pictures for a day, so visitors
  would have seen drawings and figures side by side. The new ones live in `s/`, and the viewer's address has a version.
- "Drag to turn" sat at the top of the picture, on the head of everybody who stands. It is in the corner now.

## Rules

- A picture that changes its look changes its address.
- Say what the page shows. "3D figure" stays off the pages about the app until a released version has it.
