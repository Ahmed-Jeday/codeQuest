/* eslint-disable @next/next/no-img-element */
import { srcLink } from "./data";
import AwardBand from "./AwardBand";
import RawSvg from "./RawSvg";
import ReadCta from "./ReadCta";

const STORIES = [
  {
    name: "Alan Geirnaert 🇫🇷",
    img: "/sites/codedex/images/stories/alan.png",
    alt: "Alan Geirnaert 🇫🇷",
    occupation: "Fullstack Developer at App'Ines",
    description:
      "I completed every Codédex course exercise, project tutorial, code challenge... And it paid off. Five months later, I landed a real internship as a Fullstack Developer and was accepted into a Master's program in Software Development.",
    cta: "Read Alan's story",
    blog: "/blog/from-retail-to-fullstack-developer-alan-geirnaert",
  },
  {
    name: "Moses James 🇺🇸",
    img: "/sites/codedex/images/stories/moses.png",
    alt: "Moses James 🇺🇸",
    occupation: "Software Developer at Deloitte",
    description:
      "After winning 1st place at the Codédex Holiday Hackathon, everything changed. Five months later, I landed my first tech job as a Software Developer at Deloitte. Codédex reignited my passion for coding and gave me a community that feels like home.",
    cta: "Read Moses's story",
    blog: "/blog/from-uber-eats-to-sofware-developer-at-deloitte-tj-moses-james",
  },
  {
    name: "Anjali Sharma 🇮🇳",
    img: "/sites/codedex/images/stories/anjali.png",
    alt: "Anjali Sharma 🇮🇳",
    occupation: "Fullstack Developer at Noida",
    description:
      "I met with incredible mentors who reviewed my resume and encouraged me. I've genuinely fallen in love with the Codédex platform – from the learning experience to the amazing community to the playful props. Huge love and a massive thank you to the entire team.",
    cta: "Read Anjali's story",
    blog: "/blog/from-best-first-time-hack-to-fullstack-developer-anjali-sharma",
  },
];

export default function Testimonials() {
  return (
    <div className="sc-5475f13b-0 iHgJPc">
      <div className="wol-main-wrapper">
        <div className="title">
          <h3 className="python-typewriter-wrapper">
            Success stories from our learners{" "}
            <img src="/sites/codedex/images/homepage/hearticon.svg" alt="heart icon" />
          </h3>
        </div>
        <div className="sc-54093850-0 YGlIk learner-quotes">
          {STORIES.map((story) => (
            <div className="sc-a73a89e6-1 hOlZS sc-315f4173-0 fjXeWz" key={story.name}>
              <div className="sc-a73a89e6-1 hOlZS inner-pixel-wrapper">
                <div className="img-wrapper">
                  <img
                    src={story.img}
                    className="learner image"
                    loading="lazy"
                    alt={story.alt}
                  />
                </div>
                <div className="main-content">
                  <div className="name-occupation">
                    <p className="name">{story.name}</p>
                    <p className="occupation">
                      <RawSvg name="occupationIcon" /> {story.occupation}
                    </p>
                  </div>
                  <p className="description">{story.description}</p>
                  <a href={srcLink(story.blog)} style={{ textDecoration: "none" }}>
                    <button className="sc-4b10e30-0 cOTAuk  nes-pointer ">
                      <span className="before"></span>
                      <span className="btn-content">
                        {story.cta} <RawSvg name="storyArrow" />
                      </span>
                      <span className="after"></span>
                    </button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <AwardBand />
      <ReadCta />
    </div>
  );
}
