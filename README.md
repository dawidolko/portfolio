<a href="https://olkodawid.dawidolko.pl/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/banner-night.webp">
    <img src="docs/readme/banner-day.webp" alt="Dawid Olko, Fullstack / AI Developer from Rzeszów, Poland" width="100%">
  </picture>
</a>

# Portfolio

The personal site of Dawid Olko, Fullstack / AI Developer from Rzeszów, Poland. It shows 64 projects with their
screenshots, a photo blog, the current CV and the way to [Skribly](https://skribly.pl/). The look comes from Polish
mountain trails: painted stripes mark where you are, signpost boards show where to go, and the night theme walks the
yellow trail instead of the red one.

[Live site](https://olkodawid.dawidolko.pl/) | [Style guide](docs/styleguide.md) | [CV](https://cv.dawidolko.pl/en/) | [dawidolko.pl](https://dawidolko.pl/)

## Screenshots

| Home, day | Home, night |
| --- | --- |
| ![Home page by day: the name, a signpost and a portrait by Lake Solina](docs/screenshots/home-day.webp) | ![Home page by night, on deep blue with the yellow trail](docs/screenshots/home-night.webp) |

| Projects | Skribly on the home page |
| --- | --- |
| ![Projects page with a technology filter and large rows](docs/screenshots/projects.webp) | ![Amber band with a signpost to the live parts of Skribly](docs/screenshots/skribly.webp) |

| About | Blog |
| --- | --- |
| ![Skills with links to the projects that use them](docs/screenshots/about.webp) | ![Photo journal with wide and tall pictures](docs/screenshots/blog.webp) |

## Features

- **Projects by technology.** Filter the list, or start from a skill on the About page. The address keeps the choice.
- **Two designed themes.** The first visit follows the system, the switch in the bar is remembered.
- **Ready before the script.** Every address is prerendered HTML that React then hydrates.
- **Accessible.** Checked with axe against WCAG 2.2 AA in both themes, with a panel for text size, contrast and motion.
- **Installable.** A PWA that opens offline, with an install button in the footer.
- **One source of data.** Project text and screenshots come from [dawidolko.pl](https://github.com/dawidolko/dawidolko.pl).

## Getting started

Node.js 22 is what the deployment uses.

```bash
git clone https://github.com/dawidolko/portfolio.git
cd portfolio
npm ci
npm start
```

| Script | What it does |
| --- | --- |
| `npm start` | development server |
| `npm run build` | production build and a static page for every address |
| `npm test` | tests |
| `npm run projects:sync` | copies the project data from dawidolko.pl |

A push to `main` publishes the site through GitHub Actions.

## Structure

```text
public/        fonts, icons, service worker, accessibility panel, support button
scripts/       prerendering, theme start-up, project data sync
src/
  pages/       one file for each address
  components/  navigation, signpost, project rows, Skribly, picture viewer
  data/        routes, project data, chosen projects
  styles/      tokens first, then base, chrome, pages, skribly
docs/          style guide and pictures for this file
```

React 17, React Router 6, Create React App and plain CSS.

## Licence

The code is under the [MIT License](LICENSE). Fonts keep their own licences, listed in [CREDITS.md](CREDITS.md).
