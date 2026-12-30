/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  COMMUNITY_LINKS,
  LEARN_TRACKS,
  PRACTICE_LINKS,
  RECOMMENDED_COURSES,
  srcLink,
} from "./data";
import RawSvg from "./RawSvg";
import JavaSvg from "./JavaSvg";
import { useNavigate } from "react-router-dom";


type DropdownName = "learn" | "practice" | "community";

export default function Header({
  onOpenSearch,
  onOpenMenu,
  theme,
  onToggleTheme,
}: {
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
}) {
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState<DropdownName | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const openTimer = useRef<number | null>(null);

  const clearTimers = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    if (openTimer.current) window.clearTimeout(openTimer.current);
    closeTimer.current = null;
    openTimer.current = null;
  };

  const openNow = useCallback((name: DropdownName) => {
    clearTimers();
    setDropdown(name);
  }, []);

  const openSoon = useCallback((name: DropdownName) => {
    clearTimers();
    openTimer.current = window.setTimeout(() => setDropdown(name), 80);
  }, []);

  const closeSoon = useCallback(() => {
    clearTimers();
    closeTimer.current = window.setTimeout(() => setDropdown(null), 140);
  }, []);

  const closeNow = useCallback(() => {
    clearTimers();
    setDropdown(null);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNow();
    };
    const onPointerDown = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeNow();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      clearTimers();
    };
  }, [closeNow]);

  return (
    <div ref={headerRef}>
      <div id="global-header" className="sc-3714afb3-0 eTwyju">
        <div className="inner-header-container">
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
          <div
            className="sc-822adc29-0 bSfPmD"
            style={{ justifyContent: "space-between", gap: "8px" }}
          >
            <div className="nav-container-links">
              <div
                className="sc-5ba23eb8-0 esqNLS false"
                style={{ position: "static" }}
                onMouseEnter={() => openSoon("learn")}
                onMouseLeave={closeSoon}
              >
                <a href={srcLink("/courses")}>
                  <button className="nes-pointer">
                    Learn
                    <span className="arrow-to-rotate">
                      <RawSvg name="learnArrow" />
                    </span>
                  </button>
                </a>
              </div>
              <div
                className="sc-5ba23eb8-0 esqNLS false"
                style={{ position: "relative" }}
                onMouseEnter={() => openSoon("practice")}
                onMouseLeave={closeSoon}
              >
                <button
                  className="nes-pointer"
                  aria-expanded={dropdown === "practice"}
                  onClick={() => (dropdown === "practice" ? closeNow() : openNow("practice"))}
                >
                  Practice
                  <span className="arrow-to-rotate">
                    <RawSvg name="practiceArrow" />
                  </span>
                </button>
              </div>
              <div className="sc-ff2e47bc-0 oVMBP">
                <a href={srcLink("/builds")}>
                  <button>Build</button>
                </a>
              </div>
              <div
                className="sc-5ba23eb8-0 esqNLS false"
                style={{ position: "relative" }}
                onMouseEnter={() => openSoon("community")}
                onMouseLeave={closeSoon}
              >
                <a href={srcLink("/community")}>
                  <button className="nes-pointer">
                    Community
                    <span className="arrow-to-rotate">
                      <RawSvg name="communityArrow" />
                    </span>
                  </button>
                </a>
              </div>
              <div className="sc-ff2e47bc-0 oVMBP">
                <a
                  href="/codecampus"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/codecampus");
                  }}
                >
                  <button className="nes-pointer">
                    
                    CodeCampus
                  </button>
                </a>
              </div>
              <div className="sc-ff2e47bc-0 oVMBP">
                <a href={srcLink("/pricing")}>
                  <button>Pricing</button>
                </a>
              </div>
            </div>
            <div className="nav-user-actions">
              {onToggleTheme ? (
                <div className="sc-757c6630-0 gXGTeD">
                  <button
                    type="button"
                    className="icon-container nes-pointer"
                    style={{ all: "unset" }}
                    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                    onClick={onToggleTheme}
                  >
                    <JavaSvg name="themeSun" />
                  </button>
                </div>
              ) : null}
              <div id="global-search-toggle" className="sc-757c6630-0 gXGTeD">
                <div className="icon-container nes-pointer" onClick={onOpenSearch}>
                  <RawSvg name="searchIcon" />
                </div>
              </div>
              <a href="/signup"
                      style={{ all: "unset" }}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/signup");
                      }}>
                                    <button className="sc-4b10e30-0 iQVYCr  nes-pointer ">
                  <span className="before"></span>
                  <span className="btn-content">
                    <span>Sign up</span>
                  </span>
                  <span className="after"></span>
                </button>
              </a>
            </div>
          </div>
        </div>

        {dropdown === "learn" ? (
          <div
            className="sc-e2785b60-0 koMJDC"
            onMouseEnter={() => openNow("learn")}
            onMouseLeave={closeSoon}
          >
            <div className="outer-app-container-div">
              <div className="sc-b8ad7ba-0 hLnGnR">
                <div className="learn-dropdown-container">
                  <div className="recommended-container">
                    <p className="title">Recommended</p>
                    <div className="recommended-courses">
                      {RECOMMENDED_COURSES.map((course) => (
                        <a key={course.href} href={srcLink(course.href)} style={{ all: "unset" }}>
                          <div className="course nes-pointer">
                            <img src={course.img} alt="course-image" />
                            <div className="text-content">
                              <p>{course.title}</p>
                              <p>{course.description}</p>
                            </div>
                          </div>
                        </a>
                      ))}
                      <a href={srcLink("/courses")} style={{ all: "unset" }}>
                        <button className="sc-4b10e30-0 ihwqip all-courses-button nes-pointer nes-pointer ">
                          <span className="before"></span>
                          <span className="btn-content">
                            <span>All Courses</span>
                            <RawSvg name="allCoursesArrow" />
                          </span>
                          <span className="after"></span>
                        </button>
                      </a>
                    </div>
                  </div>
                  <div className="tracks-container">
                    {LEARN_TRACKS.map((track) => (
                      <div className="track" key={track.title}>
                        <p className="title">{track.title}</p>
                        <div className="course-list">
                          {track.links.map((link) => (
                            <a key={link.href} href={srcLink(link.href)} style={{ all: "unset" }}>
                              <p className="nes-pointer individual-course false">
                                {link.label}
                                {link.club ? <span className="club-only-tag">CLUB</span> : null}
                              </p>
                            </a>
                          ))}
                        </div>
                        {track.extra?.map((group) => (
                          <div key={group.title}>
                            <p className="title" style={{ paddingTop: "2.15rem" }}>
                              {group.title}
                            </p>
                            <div className="course-list">
                              {group.links.map((link) => (
                                <a key={link.href} href={srcLink(link.href)} style={{ all: "unset" }}>
                                  <p className="nes-pointer individual-course false">
                                    {link.label}
                                    {link.club ? (
                                      <span className="club-only-tag">CLUB</span>
                                    ) : null}
                                  </p>
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {dropdown === "practice" ? (
          <div
            className="kMWzCn"
            onMouseEnter={() => openNow("practice")}
            onMouseLeave={closeSoon}
          >
            <div className="bbXSLh profile-dropdown">
              {PRACTICE_LINKS.map((link) => (
                <a key={link.href} href={srcLink(link.href)} style={{ textDecoration: "none" }}>
                  <div className="dropdown-item nes-pointer false">
                    <p>{link.label}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : null}

        {dropdown === "community" ? (
          <div
            className="bdqxDK"
            onMouseEnter={() => openNow("community")}
            onMouseLeave={closeSoon}
          >
            <div className="bbXSLh profile-dropdown">
              {COMMUNITY_LINKS.map((link) => (
                <a key={link.href} href={srcLink(link.href)} style={{ textDecoration: "none" }}>
                  <div className="dropdown-item nes-pointer false">
                    <p>{link.label}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div id="mobile-global-header" className="sc-df40b4b3-0 eYElgU">
        <div className="inner-header-container">
          <h2 className="sc-976ec8ab-0 kbVCSr nes-pointer notranslate" translate="no">
            <a className="global-logo" href={srcLink("/")}>
              <div className="">
                <img
                  src="/sites/codedex/images/coin-cropped.png"
                  width={25}
                  height={28}
                  alt="coin logo"
                  className="logo-image"
                />
              </div>
              <span className="logo-text">CodeQuest</span>
            </a>
          </h2>
          <div className="sc-fb989cbf-0 dOzTBN">
            <div id="global-search-toggle" className="sc-757c6630-0 gXGTeD">
              <div className="icon-container nes-pointer" onClick={onOpenSearch}>
                <RawSvg name="mobileSearchIcon" />
              </div>
            </div>
            <div className="icon-container nes-pointer" onClick={onOpenMenu}>
              <RawSvg name="hamburgerIcon" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
