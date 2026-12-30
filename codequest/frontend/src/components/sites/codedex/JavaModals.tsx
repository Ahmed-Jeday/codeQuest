"use client";

import { useState } from "react";
import JavaSvg from "./JavaSvg";
import { JAVA_CHECKPOINT_PROJECTS } from "./java-data";
import { srcLink } from "./data";

/** Full-screen checkpoint-project picker opened from the "Choose a Project" button. */
export function JavaCutsceneModal({
  selectedProject,
  onSelectProject,
  onStartProject,
  onClose,
}: {
  selectedProject: number;
  onSelectProject: (index: number) => void;
  onStartProject: (index: number) => void;
  onClose: () => void;
}) {
  const [soundOn, setSoundOn] = useState(true);
  return (
    <div
      className="sc-7afd12b6-0 jGOLPu"
      style={{ opacity: 1, transition: "opacity 1.5s ease-in-out" }}
    >
      <div className="sc-33d44be9-0 UJpvl cutscene-consumer-nav-wrapper">
        <div className="btn-wrapper">
          <button className="sc-4b10e30-0 gcZxlR  nes-pointer " onClick={() => setSoundOn((value) => !value)}>
            <span className="before"></span>
            <span className="btn-content">
              <JavaSvg name={soundOn ? "speakerOn" : "speakerOff"} />
              <span className="btn-text">{soundOn ? "Sound on" : "Sound off"}</span>
            </span>
            <span className="after"></span>
          </button>
        </div>
        <div className="codedex-logo-wrapper">
          <h2 className="sc-976ec8ab-0 kbVCSr nes-pointer notranslate" translate="no">
            <a className="global-logo" href={srcLink("/")}>
              <div className="">
                <img
                  src="/sites/codedex/images/coin-cropped.png"
                  width={25}
                  height={28}
                  alt="coin logo"
                  className="logo-image animate"
                />
              </div>
              <span className="logo-text">CodeQuest</span>
            </a>
          </h2>
        </div>
        <div className="btn-wrapper skip" style={{ opacity: 0 }}>
          <button disabled className="sc-4b10e30-0 jNkoUo  nes-pointer disabled">
            <span className="before"></span>
            <span className="btn-content">
              <span className="btn-text">Skip</span>
              <JavaSvg name="skipArrow" />
            </span>
            <span className="after"></span>
          </button>
        </div>
      </div>
      <div className="cutscene-main-content">
        <div className="sc-e9061cd3-0 hzgxuT">
          <p className="next">Next up:</p>
          <div className="header-wrapper">
            <p className="header">Java Checkpoint Project</p>
          </div>
          <p className="description">
            You&apos;ve got the basics down. Now let&apos;s get hands on and build something! <br />
            Select a Checkpoint Project to get started:
          </p>
          <div className="projects-list">
            {JAVA_CHECKPOINT_PROJECTS.map((project, index) => {
              const selected = index === selectedProject;
              const stateClass = `sc-a73a89e6-1 ${selected ? "giHqMC" : "hOlZS"}`;
              return (
                <div key={project.title} className="sc-e9061cd3-1 iDuDrK">
                  <div
                    className={`${stateClass} project-container nes-pointer`}
                    style={{ backgroundColor: selected ? "rgb(0, 86, 141)" : "rgb(30, 41, 59)" }}
                    onClick={() => onSelectProject(index)}
                  >
                    <div
                      className={`${stateClass} inner-project-container`}
                      style={{ backgroundColor: selected ? "rgb(4, 45, 77)" : "rgb(2, 6, 23)" }}
                    >
                      <img className="project-image" src={project.img} alt="" />
                      <p className="project-title">{project.title}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="cutscene-button-wrapper">
        <button className="sc-4b10e30-0 chwrwA  nes-pointer " onClick={() => onStartProject(selectedProject)}>
          <span className="before"></span>
          <span className="btn-content">Start project</span>
          <span className="after"></span>
        </button>
        <button className="sc-4b10e30-0 cOTAuk  nes-pointer " onClick={onClose}>
          <span className="before"></span>
          <span className="btn-content">Skip to Chapter 5</span>
          <span className="after"></span>
        </button>
      </div>
    </div>
  );
}

/** "Example Java Certificate" lightbox opened from the Course Certificate chapter. */
export function JavaCertificateModal({
  image,
  onClose,
}: {
  image: string;
  onClose: () => void;
}) {
  return (
    <div
      className="sc-5af25b56-0 jcjLIN sc-2d880453-0 iuEcrU"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <dialog className="sc-1f5ceea8-0 jZsQPE sc-42b53b31-0 gULhyk cert-view-popup">
        <div className="cross-with-header">
          <p>Example Java Certificate</p>
          <div className="icon-container nes-pointer" onClick={onClose}>
            <JavaSvg name="certClose" />
          </div>
        </div>
        <div className="inner-popup-container">
          <img src={image} alt="cert image example" />
        </div>
      </dialog>
    </div>
  );
}
