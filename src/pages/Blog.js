import React, { useRef } from "react";
import Viewer from "../components/Viewer";
import hello from "../assets/Blog/hello.webp";
import helloMedium from "../assets/Blog/hello-960.webp";
import helloSmall from "../assets/Blog/hello-640.webp";
import childhood from "../assets/Blog/childhood.webp";
import childhoodMedium from "../assets/Blog/childhood-960.webp";
import childhoodSmall from "../assets/Blog/childhood-640.webp";
import love from "../assets/Blog/love.webp";
import loveMedium from "../assets/Blog/love-960.webp";
import loveSmall from "../assets/Blog/love-640.webp";
import sport from "../assets/Blog/sport.webp";
import sportMedium from "../assets/Blog/sport-960.webp";
import sportSmall from "../assets/Blog/sport-640.webp";
import computerscience from "../assets/Blog/computerscience.webp";
import computerscienceMedium from "../assets/Blog/computerscience-960.webp";
import computerscienceSmall from "../assets/Blog/computerscience-640.webp";
import family from "../assets/Blog/family.webp";
import familyMedium from "../assets/Blog/family-960.webp";
import familySmall from "../assets/Blog/family-640.webp";
import graduation from "../assets/Blog/graduation.webp";
import graduationMedium from "../assets/Blog/graduation-960.webp";
import graduationSmall from "../assets/Blog/graduation-640.webp";
import egypt from "../assets/Blog/egypt.webp";
import egyptMedium from "../assets/Blog/egypt-960.webp";
import egyptSmall from "../assets/Blog/egypt-640.webp";
import mountains from "../assets/Blog/mountains.webp";
import mountainsSmall from "../assets/Blog/mountains-640.webp";

/* The 960 px files and the 84vw below keep phones away from the full-size pictures.
   `span` is the width in the journal grid, chosen so that a wide and a tall picture share a row. */
const ENTRIES = [
  {
    title: "Hello!",
    span: "wide",
    size: [1400, 1051],
    src: hello,
    medium: helloMedium,
    small: helloSmall,
    alt: "Dawid on an old steel bridge over a river",
    text: "A personal introduction: who I am, my passion for programming, teamwork, and the path that led me here.",
  },
  {
    title: "Childhood",
    span: "tall",
    size: [1050, 1400],
    src: childhood,
    medium: childhoodMedium,
    small: childhoodSmall,
    alt: "Dawid as a child in a white shirt with a medal",
    text: "A time worth returning to: childhood interests, technology, drawing, storytelling and the curiosity that shaped who I am.",
  },
  {
    title: "Love",
    span: "half",
    size: [1400, 1051],
    src: love,
    medium: loveMedium,
    small: loveSmall,
    alt: "Dawid and a woman holding each other by a desk",
    text: "Someone I care about: love, trust and the people who make our lives meaningful.",
  },
  {
    title: "Sport",
    span: "half",
    size: [1400, 1051],
    src: sport,
    medium: sportMedium,
    small: sportSmall,
    alt: "Trained torso in warm light",
    text: "A healthy mind in a healthy body: training, mental health, mountain hiking and team activities outdoors.",
  },
  {
    title: "Computer Science",
    span: "wide",
    size: [1400, 1051],
    src: computerscience,
    medium: computerscienceMedium,
    small: computerscienceSmall,
    alt: "Dawid holding a desktop computer with a glass side",
    text: "Never-ending learning: my passion for computer science, new technology and creative problem-solving.",
  },
  {
    title: "Family",
    span: "tall",
    size: [1050, 1400],
    src: family,
    medium: familyMedium,
    small: familySmall,
    alt: "Dawid with a family member on a rocky mountain ridge",
    text: "Continuous support: family bonds, shared values and the strength that keeps us grounded every day.",
  },
  {
    title: "Graduation",
    span: "third",
    size: [1050, 1400],
    src: graduation,
    medium: graduationMedium,
    small: graduationSmall,
    alt: "Dawid in a grey suit holding a bound engineering thesis",
    text: "A new chapter begins: my thesis defence, graduation and the move from academic life to a professional career.",
  },
  {
    title: "Egypt",
    span: "third",
    size: [1050, 1400],
    src: egypt,
    medium: egyptMedium,
    small: egyptSmall,
    alt: "Dawid in goggles and a checked scarf in the desert",
    text: "Journey to ancient wonders: the pyramids, the Nile, history, culture and an unforgettable holiday.",
  },
  {
    title: "Mountains",
    span: "third",
    size: [900, 675],
    src: mountains,
    small: mountainsSmall,
    alt: "Dawid by Lake Solina with wooded hills behind",
    text: "Summer 2026 in the Polish mountains: a cruise on Lake Solina, a rainy funicular ride and Morskie Oko at dawn. Time away from the screen.",
  },
];

const SPANS = { wide: "entry entry--wide", tall: "entry entry--tall", half: "entry entry--half", third: "entry" };
const PICTURES = ENTRIES.map(({ src, alt, title }) => ({ src, alt, name: title }));

function Blog() {
  const viewer = useRef(null);
  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>Blog</h1>
        <p className="lead">Personal stories, thoughts and experiences from my life, one photograph each.</p>
      </div>
      <div className="journal">
        {ENTRIES.map(({ title, span, size, src, medium, small, alt, text }, index) => (
          <article key={title} className={SPANS[span]}>
            <button type="button" className="entry__open" onClick={() => viewer.current.open(index)}>
              <img
                src={small}
                srcSet={`${small} 640w, ${medium ? `${medium} 960w, ` : ""}${src} ${size[0]}w`}
                sizes={span === "wide" ? "(min-width: 1376px) 720px, (min-width: 760px) 54vw, 84vw" : "(min-width: 1376px) 600px, (min-width: 760px) 45vw, 84vw"}
                alt={alt}
                width={size[0]}
                height={size[1]}
                {...(index === 0 ? { fetchpriority: "high" } : { loading: "lazy", decoding: "async" })}
              />
              <span className="sr">, open full size</span>
            </button>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <Viewer ref={viewer} items={PICTURES} />
    </div>
  );
}

export default Blog;
