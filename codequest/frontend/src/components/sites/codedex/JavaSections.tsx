"use client";

import JavaSvg from "./JavaSvg";
import type { JavaSvgName } from "./javaSvgs";
import {
  JAVA_BUILD_OPTIONS,
  JAVA_HERO_AVATARS,
  JAVA_JOIN_IMAGE,
  JAVA_JOIN_REASONS,
  JAVA_LUMI_IMAGE,
  JAVA_TRUSTED_LOGOS,
} from "./java-data";
import { srcLink } from "./data";

export function JavaHero() {
  return (
    <main className="sc-81a33639-0 dLiFwM">
      <div className="sc-81a33639-1 ckuvWG">
        <div className="banner-container">
          <div className="difficulty-container">
            <div className="diff-tag">
              <JavaSvg name="heroDiffBars" />
              <p>BEGINNER</p>
            </div>
            <span>COURSE</span>
          </div>
          <h1>Java</h1>
          <p>
            Master Java by exploring object-oriented programming and essential data structures, building skills to
            create efficient and scalable applications!
          </p>
          <a href={srcLink("/java/01-first-program")}>
            <button className="sc-4b10e30-0 cljkZW action-button nes-pointer ">
              <span className="before"></span>
              <span className="btn-content">Start Learning for Free</span>
              <span className="after"></span>
            </button>
          </a>
          <div className="sc-7dd09c81-0 hqUHHh">
            <dl>
              <dt>
                <JavaSvg name="heroCert" />
                Earn a Certificate
              </dt>
            </dl>
            <dl>
              <dt>
                <JavaSvg name="heroClock" />
                Time to complete:
              </dt>
              <dd>22h</dd>
            </dl>
            <div className="sc-d7b69988-0 dtLANO">
              <div className="avatar-wrapper">
                {JAVA_HERO_AVATARS.map((avatar) => (
                  <a key={avatar.name} target="_blank" href={srcLink(avatar.href)}>
                    <img src={avatar.img} alt={avatar.name} />
                  </a>
                ))}
              </div>
              <span className="avatar-count">+98.5K learners</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export function JavaBuild({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const active = JAVA_BUILD_OPTIONS[activeIndex];
  return (
    <div className="sc-26d00d72-0 blkbyE">
      <div className="sc-26d00d72-1 ezmonG container">
        <div className="top-text-container">
          <p className="title">What you&apos;ll build</p>
          <p className="description-text">
            Gain the Java skills you need to build full-fledged, real-world projects. <br />
            Plus, receive personalized code reviews from experts who are here to support your journey.
          </p>
        </div>
        <div className="selector-preview">
          <div className="sc-47ef898a-0 fCgKOC selector">
            <div className="sc-47ef898a-0 fCgKOC inner-selector-container">
              <div className="options">
                {JAVA_BUILD_OPTIONS.map((option, index) => (
                  <div key={option.label} className="option nes-pointer" onClick={() => onSelect(index)}>
                    <div style={{ width: "24px", flexShrink: 0, display: "flex", justifyContent: "center" }}>
                      {index === activeIndex ? (
                        <JavaSvg name={index === 0 ? "buildArrow" : "buildArrowSelected"} />
                      ) : null}
                    </div>
                    <p>{option.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="sc-47ef898a-0 fCgKOC tv-screen">
            <div className="top-bar">
              <JavaSvg name="buildTopBarIcon" />
              <JavaSvg name="buildTopBarIcon" />
              <JavaSvg name="buildTopBarIcon" />
            </div>
            <div className="image-container">
              <img src={active.img} alt="" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function JavaTrusted() {
  return (
    <div style={{ overflow: "hidden", marginTop: "48px" }}>
      <div className="sc-88b83d03-0 kmIRTV">
        <h3>Trusted by learners from</h3>
        <div className="sc-10630a1-0 ezcGiX">
          <div className="outer-container">
            <div className="fader fader-left"></div>
            <div className="fader fader-right"></div>
            <div className="slider">
              <div className="slider-track">
                {JAVA_TRUSTED_LOGOS.map((logo, index) => (
                  <div key={`${logo.src}-${index}`} className="image-container">
                    <img className={logo.className} src={logo.src} alt="" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const JOIN_ICONS: JavaSvgName[] = ["joinIconUnlimited", "joinIconMentor", "joinIconCertificate"];

export function JavaJoin() {
  return (
    <div className="sc-d77c01f8-0 eiCxF">
      <div className="outer-app-container-div">
        <div className="sc-b8ad7ba-0 hLnGnR">
          <div className="join-club-header">
            <h2>Join the Club</h2>
            <p>
              Want to take your learning to the next level? <br />
              Get full access to all courses and more for as low as $9.99 / month.
            </p>
          </div>
          <div className="reasons-container">
            <div className="reasons">
              {JAVA_JOIN_REASONS.map((reason, index) => (
                <div key={reason.title} className="single-reason">
                  <JavaSvg name={JOIN_ICONS[index]} />
                  <div className="copy">
                    <p className="title">{reason.title}</p>
                    <p className="detail">{reason.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="image-container">
              <img src={JAVA_JOIN_IMAGE} alt="jam description" />
            </div>
          </div>
          <div className="button-container">
            <a href={srcLink("/pricing")}>
              <button className="sc-4b10e30-0 cljkZW  nes-pointer ">
                <span className="before"></span>
                <span className="btn-content">Join Club now</span>
                <span className="after"></span>
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Lumi's "Want to learn more about Java?" prompt under the chapter list. */
export function JavaLumiMessage({
  variant,
  onAsk,
}: {
  variant: "desktop" | "mobile";
  onAsk: () => void;
}) {
  const desktop = variant === "desktop";
  return (
    <div className="sc-cf720cb9-0 ANJVY computer-message">
      <div className="sc-d8a727e2-1 gbKdhd computer-image">
        <img
          src={desktop ? "/sites/codedex/images/lumi/lumi-idle.webp" : JAVA_LUMI_IMAGE}
          alt="Lumi"
        />
      </div>
      <div className={`sc-e002522a-0 kgPbVZ ${desktop ? "default-styles" : "first-scene"}`}>
        <JavaSvg name="askTriangle" />
        <div className="sc-a73a89e6-1 hOlZS message-container" style={{ padding: "16px", minHeight: "75px" }}>
          <h1 className="sc-587bcaa0-0 bVaPYz python-typewriter">
            <span className="sc-587bcaa0-1 iaSGJd">Want to learn more about Java?</span>{" "}
          </h1>
          <button className="sc-4b10e30-0 ihwqip ask-btn nes-pointer " onClick={onAsk}>
            <span className="before"></span>
            <span className="btn-content">
              <JavaSvg name="askStar" /> Ask me anything
            </span>
            <span className="after"></span>
          </button>
        </div>
      </div>
    </div>
  );
}
