import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Blaze from "../components/Blaze";
import NewTab from "../components/NewTab";
import Viewer from "../components/Viewer";
import { dateRange, describeShot, loadMedia, MEDIA_ORIGIN, repoUrl, WORK, youtube } from "../components/projectUtils";
import projects from "../data/projects.json";
import NotFound from "./NotFound";

function Gallery({ project, items }) {
  const viewer = useRef(null);
  const pictures = items.map((item) => ({
    src: item.url,
    name: describeShot(item.file).replace(/^./, (letter) => letter.toUpperCase()),
    alt: `${project.title}, ${describeShot(item.file)}`,
  }));
  return (
    <>
      <ul className="gallery">
        {items.map((item, index) => (
          <li key={item.file}>
            <a
              className="shot"
              href={item.url}
              onClick={(event) => {
                event.preventDefault();
                viewer.current.open(index);
              }}>
              <img src={item.url} alt={pictures[index].alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
            </a>
          </li>
        ))}
      </ul>
      <Viewer ref={viewer} items={pictures} />
    </>
  );
}

function YouTubeVideo({ project, video, poster }) {
  const [playing, setPlaying] = useState(false);
  const frame = useRef(null);

  useEffect(() => {
    if (playing) frame.current.focus();
  }, [playing]);

  return (
    <>
      <div className={`video${video.portrait ? " video--portrait" : ""}`}>
        {playing ? (
          <iframe
            ref={frame}
            title={`${project.title} video`}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video__start" aria-label={`Play video: ${project.title}`} onClick={() => setPlaying(true)}>
            {poster && <img src={poster} alt="" width="640" height="360" loading="lazy" decoding="async" />}
            <span className="video__play" aria-hidden="true" />
          </button>
        )}
      </div>
      <NewTab className="link" href={project.video}>Watch on YouTube</NewTab>
    </>
  );
}

/*
 * An animated WebP cannot be paused, so Stop swaps the still back in. The demo
 * file is only requested after Play, and nothing moves before that.
 */
function ScrollDemo({ project, src, still }) {
  const [playing, setPlaying] = useState(false);
  const shown = playing ? src : still;
  return (
    <div className="demo">
      <span className="shot">
        {shown && <img src={shown} alt={`${project.title}, scrolling demo`} width="1280" height="720" loading="lazy" decoding="async" />}
      </span>
      <button type="button" className="btn" onClick={() => setPlaying(!playing)}>
        {playing ? "Stop demo" : "Play demo"}
      </button>
    </div>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);
  const [media, setMedia] = useState(null);

  useEffect(() => {
    let active = true;
    setMedia(null);
    loadMedia().then((all) => {
      if (active) setMedia(all[slug] || {});
    });
    return () => {
      active = false;
    };
  }, [slug]);

  const project = projects[index];

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title}: ${project.kind} | Dawid Olko`;
    document.querySelector('meta[name="description"]').setAttribute("content", `${project.title}: ${project.tagline}.`);
  }, [project]);

  if (!project) return <NotFound />;

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const code = repoUrl(project);
  const video = youtube(project.video);
  const folder = `${WORK}/${slug}`;
  const gallery = ((media && media.gallery) || []).map((item) => ({ ...item, url: `${folder}/${item.file}` }));
  const absolute = (path) => (path ? `${MEDIA_ORIGIN}${path}` : "");
  const { shot } = project;

  return (
    <article className="detail wrap page">
      <div className="page-head">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/project">Projects</Link></li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </nav>
        <div className="detail__head">
          <div>
            <h1>{project.title}</h1>
            <p className="lead">{project.tagline}</p>
            {(project.live || code) && (
              <div className="actions">
                {project.live && <NewTab className="btn" href={project.live}>Live site</NewTab>}
                {code && <NewTab className="btn btn--quiet" href={code}>Source code</NewTab>}
              </div>
            )}
          </div>
          <dl className="detail__facts">
            <div><dt>What it is</dt><dd>{project.kind}</dd></div>
            <div><dt>When</dt><dd>{dateRange(project)}</dd></div>
            <div><dt>Stack</dt><dd>{project.stack.join(", ")}</dd></div>
            {project.creditUrl && (
              <div><dt>Credit</dt><dd><NewTab href={project.creditUrl}>{project.credit}</NewTab></dd></div>
            )}
          </dl>
        </div>
        {shot && (
          <div className="detail__cover">
            <span className="shot">
              <img
                key={slug}
                src={`${WORK}/${shot.large}`}
                {...(shot.small ? { srcSet: `${WORK}/${shot.small} 800w, ${WORK}/${shot.large} 1280w`, sizes: "(min-width: 1376px) 1248px, 92vw" } : {})}
                alt={`${project.title}, first screen`}
                width="1280"
                height="720"
                fetchpriority="high"
              />
            </span>
          </div>
        )}
      </div>

      <div className="detail__body">
        <section aria-labelledby="about-heading">
          <h2 id="about-heading">About the project</h2>
          <p>{project.summary}</p>
        </section>
        <section aria-labelledby="shows-heading">
          <h2 id="shows-heading">What it shows</h2>
          <ul className="marks">
            {project.shows.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>

      {gallery.length > 0 && (
        <section className="detail__media" aria-labelledby="gallery-heading">
          <h2 id="gallery-heading">Screenshots</h2>
          <Gallery key={slug} project={project} items={gallery} />
        </section>
      )}
      {video && (
        <section className="detail__media" aria-labelledby="video-heading">
          <h2 id="video-heading">Video</h2>
          <YouTubeVideo key={slug} project={project} video={video} poster={media ? absolute(media.videoPoster) : ""} />
        </section>
      )}
      {!video && media && media.demo && (
        <section className="detail__media" aria-labelledby="demo-heading">
          <h2 id="demo-heading">Demo</h2>
          <ScrollDemo key={slug} project={project} src={`${folder}/demo.webp`} still={absolute(media.still)} />
        </section>
      )}
      <nav className="pager" aria-label="Other projects">
        <div>
          <Link className="sign sign--back" to={`/project/${prev.slug}`} rel="prev">
            <span><span className="sign__note">Previous project</span><span className="sign__name">{prev.title}</span></span>
            <Blaze />
          </Link>
        </div>
        <div>
          <Link className="sign" to={`/project/${next.slug}`} rel="next">
            <Blaze />
            <span style={{ marginRight: "auto" }}><span className="sign__note">Next project</span><span className="sign__name">{next.title}</span></span>
          </Link>
        </div>
      </nav>
    </article>
  );
}

export default ProjectDetail;
