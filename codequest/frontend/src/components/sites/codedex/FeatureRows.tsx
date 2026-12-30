/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { PORTFOLIO_PROJECTS, srcLink } from "./data";
import RawSvg from "./RawSvg";

export default function FeatureRows() {
  const [projectIndex, setProjectIndex] = useState(0);
  const project = PORTFOLIO_PROJECTS[projectIndex];
  const total = PORTFOLIO_PROJECTS.length;

  const showPrevious = () => setProjectIndex((current) => (current - 1 + total) % total);
  const showNext = () => setProjectIndex((current) => (current + 1) % total);

  return (
    <div id="product-features" style={{ backgroundColor: "rgb(2, 6, 23)" }}>
      <div className="sc-172bcce2-1 dLkVDq">
        <div className="sc-172bcce2-0 lkdQYa">
          <div id="character" className="sc-36b6da92-0 juKKYN" style={{ flexDirection: "row" }}>
            <div className="image-container character-video-container">
              <video
                src="/sites/codedex/video/homepage/charactercustomiser.mp4"
                autoPlay
                loop
                playsInline
                muted
                tabIndex={-1}
                aria-hidden="true"
              ></video>
            </div>
            <div className="text-container">
              <h4 className="title" id="achor-placement-for-practice">
                Create your character
              </h4>
              <p className="copy">
                Customize your very own pixel-art character and personalize your learning goals to
                kick off your coding adventure! Tell us what you want to learn or build, and
                we&rsquo;ll recommend where to start.
              </p>
            </div>
          </div>

          <div
            id="character"
            className="sc-36b6da92-0 juKKYN"
            style={{ flexDirection: "row-reverse" }}
          >
            <div className="image-container character-video-container">
              <video
                src="/sites/codedex/video/homepage/chaptercomplete.mp4"
                autoPlay
                loop
                playsInline
                muted
                tabIndex={-1}
                aria-hidden="true"
              ></video>
            </div>
            <div className="text-container">
              <h4 className="title" id="achor-placement-for-practice">
                Learn, Practice, Build!
              </h4>
              <p className="copy">
                Gain XP and collect badges as you sharpen your coding skills and explore the world
                of programming. Start with beginner-friendly languages, then learn advanced topics
                like web development, data science, AI, and game development.
              </p>
            </div>
          </div>

          <div id="cert" className="sc-36b6da92-0 juKKYN" style={{ flexDirection: "row" }}>
            <div className="image-container" style={{ justifyContent: "start" }}>
              <div className="minesweaper-container">
                <img
                  src="/sites/codedex/images/homepage/certificate.webp"
                  alt="minesweeper project"
                  className="main-image cert-image"
                />
              </div>
              <img
                src="/sites/codedex/images/character_gifs/tekmLsi.gif"
                alt="character gif"
                className="character ship"
              />
            </div>
            <div className="text-container">
              <h4 className="title" id="achor-placement-for-practice">
                Earn certificates
              </h4>
              <p className="copy">
                Celebrate your hard work with LinkedIn-ready certificates of completion, plus get
                personalized feedback on your projects from dedicated code mentors. Certificates
                are available in Python, HTML, CSS, JavaScript, and more!
              </p>
            </div>
          </div>

          <div
            id="community"
            className="sc-36b6da92-0 juKKYN"
            style={{ flexDirection: "row-reverse" }}
          >
            <div
              className="image-container conversation-container"
              style={{ justifyContent: "start" }}
            >
              <img
                src="/sites/codedex/images/homepage/monthlychallenge.webp"
                alt="Monthly Challenge page"
                className="community-image"
              />
              <img
                src="/sites/codedex/images/character_gifs/qOSmiVc.gif"
                alt="characters gif"
                className="character-table"
              />
            </div>
            <div className="text-container">
              <h4 className="title" id="achor-placement-for-practice">
                Join an inspiring community
              </h4>
              <p className="copy">
                Join thousands of learners and technologists like you in the Codédex Community to
                give and receive help, collaborate on projects, and compete for prizes in Monthly
                Challenges.
              </p>
            </div>
          </div>

          <div id="portfolio" className="sc-36b6da92-0 juKKYN" style={{ flexDirection: "row" }}>
            <div
              className="image-container portfolio-container"
              style={{ justifyContent: "start" }}
            >
              <div className="minesweaper-container">
                <video
                  key={project.video}
                  src={project.video}
                  className="portfolio-video"
                  autoPlay
                  loop
                  playsInline
                  muted
                  tabIndex={-1}
                  aria-hidden="true"
                ></video>
              </div>
              <div className="bottom-bar">
                <p className="minsweaper-link">
                  <a target="_blank" rel="noreferrer" href={srcLink(project.href)}>
                    {project.title}
                  </a>{" "}
                  by{" "}
                  <a target="_blank" rel="noreferrer" href={srcLink(project.creatorHref)}>
                    {project.creator}
                  </a>
                </p>
                <div className="image-navigation">
                  <button
                    type="button"
                    className="arrow arrow-left"
                    aria-label="Previous project"
                    onClick={showPrevious}
                  >
                    <RawSvg name="arrowLeft" />
                  </button>
                  <button
                    type="button"
                    className="arrow"
                    aria-label="Next project"
                    onClick={showNext}
                  >
                    <RawSvg name="arrowRight" />
                  </button>
                </div>
              </div>
            </div>
            <div className="text-container">
              <h4 className="title" id="achor-placement-for-practice">
                Stand out with a job-ready portfolio
              </h4>
              <p className="copy">
                Build the world you want to see–our Project Tutorials and on-platform code editor
                will support you along the way.{"  "}
                Share projects on our Project Showcase, and impress friends (and recruiters 👀)
                with a portfolio of projects that are uniquely you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
