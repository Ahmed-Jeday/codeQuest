/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import type { KeyboardEvent } from "react";
import { srcLink } from "./data";

const TITLES = [
  "a Software Engineer",
  "a Web Developer",
  "a Data Scientist",
  "a Computer Scientist",
  "an AI Researcher",
  "a Game Developer",
  "a Startup Founder",
  "a Creative Technologist",
  "a Product Designer",
  "a Prompt Engineer",
];

const STEPS = [
  {
    label: "Learn",
    title: "Fun, bite-sized coding exercises",
    copy: "Learn Python, HTML, JavaScript, and more through step-by-step exercises designed to be ultra beginner-friendly (and ultra fun).",
  },
  {
    label: "Practice",
    title: "Practice your coding chops",
    copy: "Explore 100+ hours of practice content to apply what you've learned to relatable, real-world problems.",
  },
  {
    label: "Build",
    title: "Create a career-ready portfolio",
    copy: "Create your own interactive websites, games, apps, and more–and build it all on our on-platform code editor.",
  },
];

export default function StepsSection() {
  const [active, setActive] = useState(2);
  const [typed, setTyped] = useState("");

  /* Typewriter cycling through the job titles. */
  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    let index = 0;
    let chars = 0;
    let deleting = false;

    const tick = () => {
      if (cancelled) return;
      const title = TITLES[index];
      if (!deleting) {
        chars += 1;
        setTyped(title.slice(0, chars));
        if (chars >= title.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1500);
          return;
        }
        timer = window.setTimeout(tick, 85);
      } else {
        chars -= 1;
        setTyped(title.slice(0, Math.max(0, chars)));
        if (chars <= 0) {
          deleting = false;
          index = (index + 1) % TITLES.length;
          timer = window.setTimeout(tick, 250);
          return;
        }
        timer = window.setTimeout(tick, 40);
      }
    };

    timer = window.setTimeout(tick, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  /* Auto-advance every 12s; selecting a step manually resets this timer. */
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % STEPS.length);
    }, 12000);
    return () => window.clearTimeout(timer);
  }, [active]);

  const activate = (index: number) => setActive(index);

  const onRowKeyDown = (index: number) => (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate(index);
    }
  };

  return (
    <div className="sc-a52b2c21-0 gBhFwY">
      <div className="slideshow-copy">
        <div className="slots">
          <div className="slot">
            <span className="sizer" aria-hidden="true">
              Become
            </span>
            <p className="sc-4b3c2928-0 izrZzo python-typewriter">
              <span className="sc-4b3c2928-1 gUvaeb">Become</span>{" "}
            </p>
          </div>
          <div className="slot">
            {TITLES.map((title) => (
              <span className="sizer" aria-hidden="true" key={title}>
                {title}
              </span>
            ))}
            <div className="Typewriter" data-testid="typewriter-wrapper">
              <span className="Typewriter__wrapper">{typed}</span>
              <span className="Typewriter__cursor">|</span>
            </div>
          </div>
        </div>
        <p className="slideshow-subcopy">
          Begin your coding career with interactive coding courses, hands-on practice, and
          resources to support every step of your journey.
        </p>
      </div>

      <div className="sc-54093850-0 YGlIk sc-fe47f85a-0 bOFTep">
        <div className="images">
          <div className={`image${active === 0 ? " active" : ""}`}>
            <div className="sc-f49d8f69-0 bVbLgt">
              <div className="image-wrapper">
                <video
                  src="/sites/codedex/video/slideshow/learnstepvideo.mp4"
                  className="main-image"
                  aria-label="learn step video"
                  autoPlay
                  loop
                  playsInline
                  muted
                ></video>
                <img
                  src="/sites/codedex/images/character_gifs/Ai30sjf.gif"
                  alt="characters"
                  className="background-character"
                />
                <img
                  src="/sites/codedex/images/character_gifs/Ai30sjf.gif"
                  alt="characters"
                  className="background-character-2"
                />
              </div>
            </div>
          </div>
          <div className={`image${active === 1 ? " active" : ""}`}>
            <div className="sc-ced6baa-0 kAGwvV">
              <div className="image-wrapper">
                <video
                  src="/sites/codedex/video/slideshow/practicestepvideo.mp4"
                  className="main-image"
                  aria-label="practice step video"
                  autoPlay
                  loop
                  playsInline
                  muted
                ></video>
                <img
                  src="/sites/codedex/images/character_gifs/battle.gif"
                  alt="characters"
                  className="background-character"
                />
              </div>
            </div>
          </div>
          <div className={`image${active === 2 ? " active" : ""}`}>
            <div className="sc-36018fcc-0 bBBhXP">
              <div className="image-wrapper">
                <video
                  src="/sites/codedex/video/slideshow/buildstepvideo.mp4"
                  className="main-image"
                  aria-label="build step video"
                  autoPlay
                  loop
                  playsInline
                  muted
                ></video>
                <img
                  src="/sites/codedex/images/character_gifs/dZ7Qu9K.gif"
                  alt="characters"
                  className="background-character"
                />
                <a className="example" href={srcLink("/@Choice404/build/piano-board")}>
                  Piano Board by @choice404
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="steps">
          <div className="sc-5dfb9324-0 eXsqyg">
            {STEPS.map((step, index) => {
              const isActive = index === active;
              return (
                <div
                  key={step.label}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  className={`sc-6e07c652-0 ${isActive ? "iJtoMY" : "cMvrAg"}`}
                  onClick={() => activate(index)}
                  onKeyDown={onRowKeyDown(index)}
                >
                  <div className="counter"></div>
                  <div className="inner-wrapper">
                    <div className="top">
                      <label>{step.label}</label>
                      <p className="title">{step.title}</p>
                    </div>
                    <div className="copy-wrapper" aria-hidden={!isActive}>
                      <div>
                        <p className="copy">{step.copy}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
