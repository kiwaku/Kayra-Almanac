# Phone showcase verification, 2026-10-29

Implementation follows `../decisions/04-work-showcase.md`.

## Verified

- `pnpm build`: success, 80 pages. Existing backup-file warning, two unused-variable
  hints, and KaTeX Unicode warning remain.
- Full regression run in Chromium and WebKit: 142 passed in 2.1 minutes.
- Final showcase run after image cleanup and the landscape adjustment:
  24 passed in 24.2 seconds. This includes all 12 project pages and all seven
  main archive indexes at 320px and 430px, plus interactive journeys at 320px
  and 390px and a touch landscape viewport at 844x390.
- Image viewer: open from index and project page; load image; zoom; scrollable
  full-size image; fit; close; restore focus; Escape; visible landscape controls.
- Navigation: Explore disclosure, archive/contact links, non-overlapping primary
  links, jump to build notes below sticky navigation, return to Work.
- All local `<img src>` references in the built HTML resolve to actual files.
- `git diff --check`: clean.

## Problems corrected during verification

- Primary nav grid placement initially overlapped Work and Explore.
- Existing LibreWolf screenshot files were absent in the checkout, including the
  popup image also checked on the live site (404). No screenshots were fabricated.
  The project now has a labeled SVG architecture diagram derived from its notes.
  Missing captures in the project and five earlier logbook entries are explicitly
  marked unavailable; dangling gallery/image links were removed.
- RedLLM's remote demo-video metadata could stall WebKit page loading. The videos
  now preload nothing, reserve their display space, and support inline playback.
- Floating instruments could overlap tablet content and appear on landscape
  phones. Visibility and animation loops now require a fine pointer and a width
  above 1100px. The phone composition survives short landscape touch viewports.

## Saved visual review

- `screenshots/showcase-home-390.png`: first viewport.
- `screenshots/showcase-home-full-390.png`: whole work index.
- `screenshots/showcase-ferrum-390.png`: project overview and evidence.
- `screenshots/showcase-viewer-390.png`: native image viewer.

These are browser captures, not mockups. Physical-device touch feel, actual Safari
browser chrome, and cellular loading still need the user's phone check. Remote
video playback itself was not verified; the tests verify that it no longer blocks
the surrounding project document. The existing fixtures block the external KaTeX
stylesheet, so these checks do not certify live CDN math rendering.

The changes are local and have not been committed, pushed, or deployed. The
pre-existing `.gitignore` edits were left untouched.
