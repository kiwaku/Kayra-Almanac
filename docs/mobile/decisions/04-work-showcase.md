# Phone showcase, October 2026

Purpose: show a piece of work during a conversation, then open its evidence
or implementation notes. The first screen leads with projects, not a biography.

## Composition

    Signature                       Workshop Almanac
    Work              Catalog                Explore

    Project count / build notes & evidence [count is generated]
    Selected work
    Network defense, LLM testing, and browser privacy.

    01  Network defense / C + CUDA
    Ferrum: Layer II                             2026
    Short explanation of the implementation.
    One concrete result.
    Project notes                  Measurements

    02  LLM security / Python
    RedLLM ...

    03  Browser privacy / macOS
    Custom LibreWolf ...

    More from the workshop
    Every remaining project, linked with its domains.
    Full catalog with summaries

    Latest logbook
    Existing footer navigation

The three selected projects use an optional `overview` field in their existing
content collection entries. The same copy drives the index and project overview;
there is no second collection or phone-specific URL. Desktop retains its featured
project summaries. The selected list is deliberately short, with all other work
still reachable on the index and in the catalog.

## Project page

Title -> subject -> implementation summary -> result -> qualification -> jumps
to notes/logs/repository (when available) -> evidence image -> complete build notes.
Ferrum links forward to Layer III and labels Layer II's synthetic-traffic result.
RedLLM's report is described as a demo. LibreWolf is described as a single-user
setup, without implying anonymity. No new performance or adoption claims.

## Interaction and visual constraints

- Retain Arial italic headings, Courier metadata, white paper, blue links,
  signature, and ordinary document scrolling. No card grid or hero portrait.
- A compact top navigation replaces the old footer-only discovery pattern.
  Explore is a native disclosure, in document flow, containing the archive and
  contact links. This supersedes decision 02's hub-only navigation on phones.
- The promotional portfolio banner and proof tape stay on desktop; phones reach
  the professional portfolio from Explore. Project count is shown on the index.
- Evidence opens in a native modal with visible close, zoom, and original-image
  controls. Zoomed images scroll inside the viewer. Browser zoom stays enabled.
- Retain the current 768px main layout boundary, with the same phone composition
  on short landscape touch viewports (up to 1024px wide and 600px high).
  Suppress the floating desktop
  instruments at widths up to 1100px and on coarse-pointer devices. The animation
  loops use the same gate. This resolves the overlap recorded in the earlier
  tablet audit and supersedes the old 768px instrument visibility assertions.
- Check 320, 375, 390, and 430px portrait, phone landscape, and desktop. Verify
  navigation, all three selected projects, image viewing, and return paths.

An actual phone check remains necessary for browser chrome, touch feel, and
cellular loading. Emulation cannot certify those details.
