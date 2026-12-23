"use client";

import JavaChapterIcon from "./JavaChapterIcon";
import type { JavaAccordionVariant, JavaTheme } from "./JavaChapterIcon";
import JavaSvg from "./JavaSvg";
import { JAVA_SVGS } from "./javaSvgs";
import { JAVA_CHAPTERS } from "./java-data";
import type { JavaChapter } from "./java-data";
import { srcLink } from "./data";

const CLOSED_HEIGHT = 64;

function ChapterChevron({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-flex",
        transform: `rotate(${open ? 0 : -180}deg)`,
        transition: "0.4s",
        marginLeft: "-12px",
      }}
      dangerouslySetInnerHTML={{ __html: JAVA_SVGS.chapterChevron }}
    />
  );
}

function ExercisePanel({
  chapter,
  variant,
}: {
  chapter: JavaChapter;
  variant: JavaAccordionVariant;
}) {
  const rows = chapter.rows ?? [];
  return (
    <div className="sc-625fcd6-0 TkZtg">
      <p className="chapter-description">{chapter.description}</p>
      <div className="exercise-list">
        {rows.map((row, index) => (
          <div key={`${row.num}-${row.name}-${index}`} className="sc-769c9b78-0 hBHiap">
            <div className="text-container">
              <div className="exercise-number">
                <p>{row.num}</p>
              </div>
              <div className="exercise-name add-margin">
                <p>{row.name}</p>
              </div>
            </div>
            {row.href ? (
              <a href={srcLink(row.href)} style={{ all: "unset" }}>
                <button
                  className={
                    variant === "desktop"
                      ? "sc-4b10e30-0 chwrwA  nes-pointer "
                      : "sc-4b10e30-0 ihwqip  nes-pointer "
                  }
                >
                  <span className="before"></span>
                  <span className="btn-content">
                    <span className="sc-2728740c-0 fkrltV">Start</span>
                  </span>
                  <span className="after"></span>
                </button>
              </a>
            ) : (
              <button
                disabled
                className={
                  variant === "desktop"
                    ? "sc-4b10e30-0 fZiWbx  nes-pointer disabled"
                    : "sc-4b10e30-0 jNkoUo  nes-pointer disabled"
                }
              >
                <span className="before"></span>
                <span className="btn-content">???</span>
                <span className="after"></span>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CheckpointPanel({ onChooseProject }: { onChooseProject: () => void }) {
  return (
    <div className="sc-d68524a6-0 fQCvcy">
      <p>Practice your Java skills by building a project that combines all the concepts you&apos;ve learned so far!</p>
      <button className="sc-4b10e30-0 chwrwA  nes-pointer " onClick={onChooseProject}>
        <span className="before"></span>
        <span className="btn-content">Choose a Project</span>
        <span className="after"></span>
      </button>
    </div>
  );
}

function FinalPanel({ theme }: { theme: JavaTheme }) {
  return (
    <div className="sc-5d8dd3dc-0 gfNKrp">
      <div
        className="sc-772acdac-0 bXcFJp status-card"
        style={
          theme === "light"
            ? { border: "2px solid rgb(203, 213, 225)", backgroundColor: "rgb(248, 250, 252)" }
            : { border: "2px solid rgb(100, 116, 139)", backgroundColor: "rgb(15, 23, 42)" }
        }
      >
        <div className="icon">
          <JavaSvg name="finalClock" />
        </div>
        <p>Complete all exercises to unlock the Final Project </p>
      </div>
      <p>
        Ready to start building? Use the skills you&apos;ve gained throughout the course to build out a fully-fledged
        Java project!
      </p>
      <button disabled className="sc-4b10e30-0 jtBFth  nes-pointer disabled">
        <span className="before"></span>
        <span className="btn-content">
          <a href={srcLink("/java/final-project")}>Final Project</a>
        </span>
        <span className="after"></span>
      </button>
    </div>
  );
}

function CertificatePanel({
  onOpenCertificate,
  certImage,
}: {
  onOpenCertificate: () => void;
  certImage: string;
}) {
  return (
    <div className="sc-fa8e571c-0 cRxYhe">
      <p className="top-text">
        Celebrate your hard work in Java with a LinkedIn-ready certificate of completion. After completing every
        chapter, request a certificate and get your projects reviewed by an expert code mentor.
      </p>
      <img src={certImage} alt="course cert example" className="course-cert-example" />
      <div className="btn-wrapper">
        <button className="sc-4b10e30-0 gcZxlR  nes-pointer " onClick={onOpenCertificate}>
          <span className="before"></span>
          <span className="btn-content">View example certificate</span>
          <span className="after"></span>
        </button>
      </div>
    </div>
  );
}

export default function JavaChapterAccordion({
  variant,
  theme,
  openChapters,
  onToggleChapter,
  onChooseProject,
  onOpenCertificate,
  certImage,
}: {
  variant: JavaAccordionVariant;
  theme: JavaTheme;
  openChapters: ReadonlySet<number>;
  onToggleChapter: (index: number) => void;
  onChooseProject: () => void;
  onOpenCertificate: () => void;
  certImage: string;
}) {
  return (
    <div className="sc-a73a89e6-1 hOlZS course-chapter-container">
      <div className="line" style={{ backgroundColor: theme === "light" ? "rgb(226, 232, 240)" : "rgb(51, 65, 86)" }}></div>
      {JAVA_CHAPTERS.map((chapter, index) => {
        const open = openChapters.has(index);
        const openHeight = variant === "desktop" ? chapter.desktopHeight : chapter.mobileHeight;
        return (
          <div
            key={chapter.id}
            className="sc-5afc2f2d-0 cHRQpD"
            style={{ height: open ? `${openHeight}px` : `${CLOSED_HEIGHT}px` }}
          >
            <div className="top-header nes-pointer false" onClick={() => onToggleChapter(index)}>
              <div style={{ zIndex: 20 }}>
                <JavaChapterIcon chapter={chapter} variant={variant} open={open} theme={theme} />
              </div>
              <div className="center-items">
                <h2>{chapter.title}</h2>
                {chapter.club ? <p>CLUB</p> : null}
              </div>
              <ChapterChevron open={open} />
            </div>
            <div className="sc-1010af97-0 epmACq">
              <div className="space-filler"></div>
              {chapter.kind === "exercises" ? <ExercisePanel chapter={chapter} variant={variant} /> : null}
              {chapter.kind === "checkpoint" ? <CheckpointPanel onChooseProject={onChooseProject} /> : null}
              {chapter.kind === "final" ? <FinalPanel theme={theme} /> : null}
              {chapter.kind === "certificate" ? (
                <CertificatePanel onOpenCertificate={onOpenCertificate} certImage={certImage} />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
