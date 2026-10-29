# Mobile reading verification, 2026-10-29

Implementation follows `../decisions/05-mobile-reading.md`. This report supersedes
the navigation and opening-layout descriptions in the earlier showcase report.

## Final Verification

- Production build: success, 80 pages. No Astro check errors; the existing unused
  `fps` hint, backup-file warning, and KaTeX Unicode warning remain.
- Full regression suite: **158 passed in 2.3 minutes**, Chromium and WebKit,
  with retries disabled. Includes desktop, layout boundaries, portrait phones,
  touch landscape, reduced motion, and local image-reference integrity.
- All 12 project pages and the main archive indexes reflow at 320px and 430px.
- Complete reading flows cover project introductions, section jumps, home return,
  evidence viewing, combined catalog filters and reset, table scrolling, gallery
  selection, date layout, secondary metadata, and About contact navigation.
- Visual review: 11 routes at 390x844, menu at 320x568, plus desktop home/gallery.
  First home project title is at y=132px; Hephaestus evidence starts at y=354px.
- `git diff --check`: clean.

## Corrections During Review

- Replaced ambiguous wrapping filter labels with explicit label/control pairs.
- Increased the mobile notebook metadata selector's specificity so page-scoped
  tag styling cannot override it.
- Matched the first paper H1 by type rather than first-child position, because
  the inserted Build notes heading precedes it.
- Added regression assertions for the notebook tags and repeated paper title.

## Saved Captures

- `screenshots/reading-home-390.png`
- `screenshots/reading-hephaestus-390.png`
- `screenshots/reading-catalog-390.png`
- `screenshots/reading-gallery-390.png`
- `screenshots/reading-table-390.png`
- `screenshots/reading-menu-320.png`

`reading-measurements.json` records route heights and heading/image positions.
Hidden desktop/mobile alternatives remain in the DOM, so zero-position headings
in that diagnostic file are not visible content.

## Release Boundary

### Typography Follow-Up

The mobile Almanac wordmark now uses the same bold italic sans-serif treatment
as the headings. Project years use normal-weight monospaced metadata; archive
domain labels and project log dates use a consistent 12px size. Desktop styles
are unchanged. Captures and measurements above were refreshed after this pass.

The production build passes. The typography, reading-flow, and showcase tests
passed **38/38 in 30.3 seconds**, Chromium and WebKit, with retries disabled.
The gallery test now explicitly waits for its filter result before enumerating
visible groups, correcting a navigation-timing race exposed during this run.

The preview is local, with the previously approved temporary Wi-Fi access on
port 4322. No commit, push, or production deployment was made. The pre-existing
`.gitignore` changes were left untouched.

A physical-phone check remains necessary for touch feel, Safari browser chrome,
and actual network loading. Remote video playback was not certified. The test
fixture blocks the external KaTeX stylesheet, so live CDN math rendering is not
covered by these results. Existing missing LibreWolf captures remain explicitly
marked unavailable rather than fabricated; see the earlier showcase report.
