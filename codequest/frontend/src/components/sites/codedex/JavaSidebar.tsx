"use client";

import type { JavaTheme } from "./JavaChapterIcon";
import JavaSvg from "./JavaSvg";
import { JAVA_BADGES, JAVA_CHEAT_SHEETS, JAVA_PROGRESS_ROWS } from "./java-data";
import { srcLink } from "./data";

const PROGRESS_ICONS = ["progressIconExercises", "progressIconProjects", "progressIconXp"] as const;

export function JavaUserCard() {
  return (
    <div className="sc-a73a89e6-1 hOlZS sc-96ccff2f-0 hLfOJT">
      <div className="user-info">
        <img src="/sites/codedex/images/boy.gif" alt="user avater" className="nes-pointer" />
        <div className="name">
          <p className="username">Your Name</p>
          <p className="rank">Level 1</p>
        </div>
      </div>
      <p className="create-account">Create an account to save your progress.</p>
      <a href={srcLink("/signup")} style={{ all: "unset" }}>
        <button className="sc-4b10e30-0 gcZxlR  nes-pointer ">
          <span className="before"></span>
          <span className="btn-content">Sign up</span>
          <span className="after"></span>
        </button>
      </a>
    </div>
  );
}

export function JavaProgressCard({ theme }: { theme: JavaTheme }) {
  const trackColor = theme === "light" ? "rgb(241, 245, 249)" : "rgb(30, 41, 59)";
  return (
    <div className="sc-a73a89e6-1 hOlZS sc-f8e16e15-0 bswBaa">
      <div className="title-container">
        <p className="crouse-title">Course Progress</p>
      </div>
      {JAVA_PROGRESS_ROWS.map((row, index) => (
        <div key={row.name} className="sc-3845d060-0 bKJOHS">
          <JavaSvg name={PROGRESS_ICONS[index]} />
          <div className="stats-and-bar">
            <div className="title-container">
              <p className="name">{row.name}</p>
              <p className="nums">{row.nums}</p>
            </div>
            <div
              className="sc-a73a89e6-1 hOlZS progress-bar"
              style={{ background: `linear-gradient(to right, rgb(253, 224, 71) 0%, ${trackColor} 0%)` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function JavaBadgesCard() {
  return (
    <div className="sc-a73a89e6-1 hOlZS sc-10eedc1b-0 kKmGSF">
      <div className="title-container">
        <p className="crouse-title">Course Badges</p>
        <p className="badge-count">0 / 8</p>
      </div>
      <p className="description">Complete a chapter to earn a badge — collect &apos;em all!</p>
      <div className="badge-list">
        {JAVA_BADGES.map((badge) => (
          <span key={badge} className="badge-hover nes-pointer">
            <img
              height={30}
              width={30}
              src={`/sites/codedex/images/badges/java/${badge}.png`}
              alt="lesson badge"
              style={{ filter: "saturate(0) sepia(1) hue-rotate(190deg)", opacity: 0.6 }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export function JavaCheatSheetsCard() {
  return (
    <div className="sc-a73a89e6-1 hOlZS sc-e1b9e420-0 cjVdrt">
      <div className="title-container">
        <p className="crouse-title">Cheat Sheets</p>
        <p className="badge-count">0 / 2</p>
      </div>
      <p className="description">Unlock printables with Java functions and concepts</p>
      <div className="cs-list">
        {JAVA_CHEAT_SHEETS.map((label) => (
          <div key={label} className="item">
            <JavaSvg name="cheatSheetIcon" />
            <p>{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function JavaNeedHelpCard() {
  return (
    <div className="sc-a73a89e6-1 hOlZS sc-8879e4f7-0 RwJfI">
      <div className="title-container">
        <p className="crouse-title">Need Help?</p>
      </div>
      <p className="description">Ask questions in our community!</p>
      <div className="cs-list">
        <a href={srcLink("/community")} style={{ all: "unset" }}>
          <button className="sc-4b10e30-0 gcZxlR  nes-pointer ">
            <span className="before"></span>
            <span className="btn-content">Go to Community</span>
            <span className="after"></span>
          </button>
        </a>
      </div>
    </div>
  );
}

/** Desktop right-hand column: user, progress, badges, cheat sheets and help cards. */
export default function JavaSidebar({ theme }: { theme: JavaTheme }) {
  return (
    <div className="right-components">
      <JavaUserCard />
      <JavaProgressCard theme={theme} />
      <JavaBadgesCard />
      <JavaCheatSheetsCard />
      <JavaNeedHelpCard />
    </div>
  );
}
