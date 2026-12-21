# Style guide

The live version with samples is [/styleguide](https://olkodawid.dawidolko.pl/styleguide/). The values are the custom
properties in `src/styles/tokens.css`, which every page uses.

## The idea

A Polish mountain trail. A trail is marked with a coloured stripe between two white ones, and at a crossing a signpost
with pointed boards says what lies where. The site uses both for the same job: the stripes show where you are, the
boards show where you can go. The photographs are in colour and taken outdoors.

- **Day**: lake mist, white boards, dark ink and the red trail.
- **Night**: deep lake water, light ink and the yellow trail. It is its own set of colours, not the day inverted.

## Rules

1. **The trail colour (`--accent`) marks two things**: what can be used, and where the visitor is. A heading never has it.
2. **Everything starts at the left edge** of one 1248 px page. Long text stops at 640 px. Nothing is centred except the
   words inside a button.
3. **Six type sizes** (`--t-*`), **one 8 px space scale** (`--s-*`), **two corner sizes** (`--r-*`). Boards and trail
   marks have square corners.
4. **Overpass** (from road signs) is for headings, controls and notes. **Brygada 1918** (a Polish text face) is for
   everything that is read.
5. **Projects are shown by their screenshots**, in three sizes: a case, a tile and a line of the index. Name, kind, dates
   and links are visible at once; nothing important waits for a pointer.
6. **Amber belongs to Skribly** (`src/styles/skribly.css`) and appears only on what leads there: the last menu entry, the
   band on the home page and the transition.
7. **Motion has a reason.** The boards on the home page are hung once, the Skribly boards swing out once, and the theme
   change travels down the page. Everything stops for visitors who ask for less motion.
8. **Every target is at least 44 px**, except a link inside a sentence.

## Where things go

| File | What it holds |
| --- | --- |
| `src/styles/tokens.css` | colours, sizes, spaces, corners, both themes |
| `src/styles/base.css` | elements, page grid, buttons, the trail mark |
| `src/styles/chrome.css` | navigation, phone menu, support, footer |
| `src/styles/pages.css` | signpost and the layout of each page |
| `src/styles/skribly.css` | the Skribly entry, band and transition |

A new page uses `.wrap`, `.page-head`, `.section` and the tokens. A raw colour outside `tokens.css` and `skribly.css`
is a mistake.
