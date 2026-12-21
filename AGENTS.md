# AGENTS.md

Guide for agents working on the portfolio site. Add a section per area as conventions
emerge — do not pad sections with content that is not established yet.

## What this project is

A single-page React portfolio (Create React App, React Router, no CSS framework)
deployed to GitHub Pages. It presents projects, a blog, a résumé viewer and an
about page.

Read [README.md](README.md) first — it documents the architecture and the
commands used day to day.

## Language

**UI copy and code comments are English.** Labels, buttons, validation messages,
page titles, empty states and error text are all English. User-supplied data is
rendered exactly as entered and never normalised.

## Comments

Comments explain **why**, not what. The code already says what it does.

- Use multi-line block comments for anything that needs explaining; avoid
  trailing one-line comments tacked onto the end of a statement.
- A comment that restates the code is deleted rather than reworded.
- Document the constraint, the trade-off or the failure mode that made the code
  look the way it does — that is the part a reader cannot recover from the code.

## Accessibility

Non-negotiable, and cheap if you keep to the existing components:

- Never remove the global `:focus-visible` outline.
- Decorative icons are `aria-hidden="true"`; a meaningful icon gets a
  visually-hidden text equivalent.
- One `<h1>` per page and no skipped heading levels.
- Every page has `<header>`, `<nav>`, `<main id="main-content">` and `<footer>`,
  with a skip link as the first focusable element.
- Every form control has an associated label; errors use `role="alert"`.
- Honour `prefers-reduced-motion`.

## Styling

Read [docs/styleguide.md](docs/styleguide.md) before changing how anything looks. `src/styles/tokens.css` holds every
colour, size and space for the day and the night theme; the other files use those names only. Check both themes. When a
part changes, `/styleguide` (`src/pages/Styleguide.js`) shows it too.

The theme is set before the first paint by `scripts/theme-boot.js`, which the build puts inline and allows in the
Content-Security-Policy by its hash. Nothing else may be inline.

## Prerendering

Every address is served as HTML rendered from the production bundle, and React
hydrates it. A component's first render must therefore give the same result in
the build and in the browser:

- Read `window`, the viewport or anything else from the browser in an effect,
  never during render.
- Portals and `Suspense` do not render on the server, so add them after mount.
- A class that only appears at run time must exist as a literal in the scripts,
  or `scripts/static-routes.js` trims its rules from the stylesheet.

## Project data

`src/data/projects.json` and `project-cards.json` are copies of `data/projects.json` in the dawidolko.pl
repository; change the data there and run `npm run projects:sync`, never edit the copies. `src/data/highlights.json` is
this site's own: which projects get a large row or a tile, in what order and with what text. The date rule
lives there too: `end` is `present` only for projects still worked on (Skribly, the personal sites, the CV,
MP Industries); every other project ends in the month of its last feature commit.

## Before finishing

- [ ] `npm run build` succeeds.
- [ ] `CI=true npm test` passes.
- [ ] Both themes look right at 360 px and 1440 px.
- [ ] Keyboard focus is visible on every interactive element.
- [ ] One `<h1>` per route and no skipped heading levels.
- [ ] No secrets committed.
- [ ] Copy is English.
