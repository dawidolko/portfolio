/*
 * Project text lives in one place, data/projects.json in the dawidolko.pl
 * repository. This copies it here and writes a lighter file with only what a
 * project row needs, so the home page does not carry every long description.
 * Both files also get `shot`, the first screenshot from data/media.json there,
 * because the picture has to be in the prerendered page. Run it by hand after
 * the data changes and commit the result; the CI build uses the committed
 * files and needs no network. The picture of the first project on the projects
 * page is copied to public/work/, because it is the largest thing painted there
 * and a second origin costs a connection before it can start.
 */
const fs = require("fs");
const path = require("path");

const sibling = path.join(__dirname, "..", "..", "dawidolko.pl", "data");
const remote = "https://dawidolko.pl/data";
const dataDir = path.join(__dirname, "..", "src", "data");

async function load(file) {
  const local = path.join(sibling, file);
  if (fs.existsSync(local)) return JSON.parse(fs.readFileSync(local, "utf8"));
  const response = await fetch(`${remote}/${file}`);
  if (!response.ok) throw new Error(`${remote}/${file} answered ${response.status}`);
  return response.json();
}

/*
 * `large` is the first screenshot at full size. `small` is the 800 px still of
 * the same picture, which only projects with a scrolling demo have. A tiny icon is no picture
 * of a project, so it is skipped.
 */
function shotOf(slug, media) {
  const { gallery = [], still = "" } = media[slug] || {};
  const first = gallery.find((item) => item.width >= 600);
  if (!first) return null;
  const large = `${slug}/${first.file}`;
  return still.endsWith("/poster.webp") && first.file === "desktop-1.webp" ? { large, small: `${slug}/poster.webp` } : { large };
}

const first = Object.keys(require("../src/data/highlights.json").cases)[0];

async function copyFirst({ shot }) {
  for (const rel of Object.values(shot)) {
    const local = path.join(sibling, "..", "src", "assets", "img", "work", rel);
    const target = path.join(__dirname, "..", "public", "work", rel);
    let bytes;
    if (fs.existsSync(local)) bytes = fs.readFileSync(local);
    else {
      const response = await fetch(`https://dawidolko.pl/src/assets/img/work/${rel}`);
      if (!response.ok) throw new Error(`${rel} answered ${response.status}`);
      bytes = Buffer.from(await response.arrayBuffer());
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, bytes);
  }
}

Promise.all([load("projects.json"), load("media.json")]).then(async ([source, media]) => {
  const projects = source.map((project) => ({ ...project, shot: shotOf(project.slug, media) }));
  const cards = projects.map(({ slug, title, start, end, kind, tagline, shows, stack, repo, live, video, private: closed, credit, creditUrl, shot }) => ({
    slug,
    title,
    start,
    end,
    kind,
    tagline,
    shows: shows.slice(0, 3),
    stack,
    shot,
    repo,
    live,
    video,
    private: closed,
    /*
     * Only a linked credit names an original project. A plain credit is a person
     * and stays in the full data, so it is not added to the project rows.
     */
    ...(creditUrl ? { credit, creditUrl } : {}),
  }));
  fs.writeFileSync(path.join(dataDir, "projects.json"), `${JSON.stringify(projects, null, 2)}\n`);
  fs.writeFileSync(path.join(dataDir, "project-cards.json"), `${JSON.stringify(cards, null, 2)}\n`);
  const lead = projects.find(({ slug }) => slug === first);
  if (lead && lead.shot) await copyFirst(lead);
  console.log(`${projects.length} projects synced.`);
});
