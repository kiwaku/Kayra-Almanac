# Mobile reading, October 2026

This refines decision 04 after reviewing the rendered archive on a narrow screen.
The Almanac remains a collection of work, not a personal landing-page pitch.

## Hierarchy

Use one compact masthead: signature, Almanac home link, and a Menu disclosure.
Remove the second navigation row, project count, category preamble, and repeated
site description from the phone opening. The first project title should appear
within the first 180px at the tested portrait sizes. Internal archive navigation
lives in Menu; email, GitHub, and LinkedIn live in a small footer.

Preserve the existing white-paper surface, blue links, italic headings, and
monospaced metadata. Do not replace the archive with cards, app-style tabs, or
a large promotional hero. Desktop keeps its existing masthead and featured list.

## Reading Patterns

- Every project gets a short implementation summary before its full notes.
  Results and qualifications are included where already supported; there is no
  requirement to invent metrics or supply an image for every entry.
- Home selection is an optional ordering field, separate from having a summary.
- Long project, notebook, logbook, and hardware documents get an On this page
  disclosure. Selecting a section closes it and leaves room for the masthead.
- The full research notes remain intact. Hide a repeated leading paper H1 on
  phones, not the underlying content or its source Markdown.
- Catalog records lead with title, date/status, and a short summary. Native
  domain/status controls can be combined, restored from the URL, and reset.
- Notebook/logbook indexes separate dates from titles. Log entries link their
  actual project names rather than making readers interpret project IDs.
- Wide tables keep their columns in a local horizontal-scroll region with a
  visible cue and keyboard focus when scrolling is necessary.
- Gallery groups have project context and a project picker. Photos use consistent
  4:3 thumbnails; diagrams remain uncropped. Both open the existing image viewer.
- About has section jumps and stacked timeline dates. Pages without Markdown
  source do not show an empty Raw Markdown disclosure.

## Verification Boundary

Exercise narrow portrait, wider phone portrait, short touch landscape, the layout
boundary, and desktop in Chromium and WebKit. Check complete journeys, not just
overflow: open a project, inspect evidence, jump into notes, return home, filter
the catalog, choose gallery images, and reach contact links.

Browser emulation does not certify physical touch feel, Safari browser chrome,
cellular loading, remote video playback, or live third-party math assets. A final
phone check remains part of the release decision. See the implementation report
for the exact test run and saved captures.
