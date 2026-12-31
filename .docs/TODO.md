# Portfolio: TODO

Work list for any coding agent or person. Read `AGENTS.md` and the README first. Tick a task only after `npm run build` and `npm test` pass.

## State (2026-12-31)

Version 1.6.3, live at https://olkodawid.dawidolko.pl. The layout and the violet stay as they are.

Progress: 67% (4 of 6 tasks of this list are done, each counts as one).

## Who can take what

| Who | Open tasks | Start with |
| --- | --- | --- |
| An agent alone | 1 | Test before a deploy. |
| An agent, then a person reads it | 1 | Old build tools. |
| Any person | 0 | nothing |
| The owner | 0 | nothing |
| The lawyer | 0 | nothing |

## Open

- [ ] **Old build tools.** The page stands on `react-scripts` 5.0.0 and React 17. On 2026-12-31 `npm audit` counts 2 critical and 23 high advisories, nearly all under `react-scripts`, which gets no fixes; React Router 6, which ships with the page, has a high one that version 7 fixes. Move the build to Vite and the router to 7 without a change of the look. Who: agent; review by a person.
- [ ] **Test before a deploy.** `src/App.test.js` exists and `deploy.yml` builds without running it. Who: agent.

## Done

- [x] Project cards with a page each, taken from the shared project list.
- [x] The live CV from cv.dawidolko.pl on the resume page.
- [x] The DO mark as the loader, skipped with reduced motion.
- [x] Every route written as a file, so shared links open directly.
