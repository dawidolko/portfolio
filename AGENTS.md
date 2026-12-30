# AGENTS.md

Guide for agents working on the portfolio site. Add a section per area as conventions
emerge — do not pad sections with content that is not established yet.

## What this project is

A single-page React portfolio (Create React App, React Router, react-bootstrap)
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

`src/style.css` is loaded **after** Bootstrap so the project's own rules — the
focus ring in particular — win on source order. Do not move the Bootstrap import
below it: Bootstrap ships `.btn:focus-visible { outline: 0 }`, which collapses
the focus ring back into an invisible border.

Colours are the custom properties at the top of `src/index.css`, copied from
`src/css/system.css` of dawidolko.pl. `--d-accent` is for text, icons, borders
and focus; `--d-fill` carries white labels and is too dark for text on the page.
Green stays only in the logos of others. `public/index.html`,
`public/manifest.json` and the calendar in `Github.js` repeat the values.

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
repository; change the data there and run `npm run projects:sync`, never edit the copies. The date rule
lives there too: `end` is `present` only for projects still worked on (Skribly, the personal sites, the CV,
MP Industries); every other project ends in the month of its last feature commit.

## Before finishing

- [ ] `npm run build` succeeds.
- [ ] Keyboard focus is visible on every interactive element.
- [ ] One `<h1>` per route and no skipped heading levels.
- [ ] No secrets committed.
- [ ] Copy is English.

<!-- standard:start -->
## Shared rules

The same in every repository of the owner. Their source is `standard/` in [dawidolko/dawidolko](https://github.com/dawidolko/dawidolko/tree/main/standard).

- Code, file names, commits and docs are in English. Visible texts live in the language files, with the same keys in every language, where the project has them.
- A source file opens with one block comment that says what it is for. No other comments unless the reason cannot be read from the code, and then as a block.
- Never invent a number, a review, a client or a source. An unknown value stays empty.
- Never commit a secret. Keys come from the environment.
- A change that a user can see updates `README.md`, `CHANGELOG.md` and the docs in the same commit.
- Interface: WCAG 2.2 AA, no sideways scroll at 320 px, reduced motion respected. Look at real pictures before calling it done (skill `ui-review`).
- Commits are short, in the imperative, and carry no trailers of tools.
- Skills for this repository: `release`, `repo-standard`, `ui-review`.
<!-- standard:end -->
