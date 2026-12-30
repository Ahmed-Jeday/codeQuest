/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ALL_COURSES,
  SEARCH_PEOPLE,
  SEARCH_POPULAR_COURSES,
  srcLink,
} from "./data";
import type { Course, SearchPerson } from "./data";
import RawSvg from "./RawSvg";

type Phase = "idle" | "loading" | "done";

const DEBOUNCE_MS = 900;
const SEARCH_MS = 1100;

export default function SearchDrawer({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [settled, setSettled] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  /* Focus the search field each time the drawer mounts. */
  useEffect(() => {
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(focusTimer);
  }, []);

  /* Drive the debounce -> spinner -> results timeline. */
  useEffect(() => {
    const nextQuery = query.trim();
    if (!nextQuery) return;
    const start = window.setTimeout(() => {
      setPhase("loading");
      setSettled(nextQuery);
      const finish = window.setTimeout(() => setPhase("done"), SEARCH_MS);
      timers.current.push(finish);
    }, DEBOUNCE_MS);
    timers.current.push(start);
    return clearTimers;
  }, [query, clearTimers]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleChange = (value: string) => {
    setQuery(value);
    if (!value.trim()) {
      clearTimers();
      setPhase("idle");
      setSettled("");
    }
  };

  const courseMatches = useMemo<Course[]>(() => {
    if (phase !== "done" || !settled) return [];
    const q = settled.toLowerCase();
    return ALL_COURSES.filter(
      (course) =>
        course.title.toLowerCase().includes(q) || course.description.toLowerCase().includes(q),
    );
  }, [phase, settled]);

  const peopleMatches = useMemo<SearchPerson[]>(() => {
    if (phase !== "done" || !settled) return [];
    const q = settled.toLowerCase();
    return SEARCH_PEOPLE.filter(
      (person) =>
        person.name.toLowerCase().includes(q) || person.username.toLowerCase().includes(q),
    );
  }, [phase, settled]);

  const hasQuery = query.trim().length > 0;
  const showingSettled = phase === "done";
  const noResults = showingSettled && courseMatches.length === 0 && peopleMatches.length === 0;

  const popularCoursesSection = (
    <div className="sc-ed19160e-0 iyIVOF">
      <label className="catagory-label">popular courses</label>
      <div className="results-wrapper">
        {SEARCH_POPULAR_COURSES.map((course) => (
          <a key={course.href} href={srcLink(course.href)} style={{ textDecoration: "none" }}>
            <div className="sc-3fe5e277-0 iRTPlK">
              <div className="sc-7d9be0e9-0 fnyymv search-result-img-wrapper false">
                <img src={course.img} alt="search result image" />
              </div>
              <div className="result-copy">
                <p className="result-copy-header">{course.title}</p>
                <p className="result-copy-subheader">{course.description}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );

  const peopleSection = (
    <div className="sc-ed19160e-0 iyIVOF">
      <label className="catagory-label">people to follow</label>
      <div className="results-wrapper">
        {SEARCH_PEOPLE.map((person, index) => (
          <a key={person.href} href={srcLink(person.href)} style={{ textDecoration: "none" }}>
            <div className="sc-3fe5e277-0 iRTPlK">
              <div className="sc-7d9be0e9-0 fnyymv search-result-img-wrapper search-user-image">
                <img src={person.avatar} alt="search result image" />
                {index > 0 ? <div className="image-skeleton-loader" aria-hidden="true"></div> : null}
              </div>
              <div className="result-copy">
                <p className="result-copy-header">{person.name}</p>
                <p className="result-copy-subheader">{person.username}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <div id="global-notification" className="sc-c95fbce5-0 iWLxUI">
      <div className="notification-hub-outer-container">
        <div className="notification-hub-container">
          <div className="sc-80bf34da-0 LjlSm">
            <div className="search-drawer-input">
              <RawSvg name="searchDrawerIcon" />
              <input
                ref={inputRef}
                placeholder="Search courses, users, and more..."
                value={query}
                onChange={(event) => handleChange(event.target.value)}
                aria-label="Search courses, users, and more"
              />
              {hasQuery ? (
                <button
                  type="button"
                  className="clear-button nes-pointer"
                  onClick={() => {
                    handleChange("");
                    inputRef.current?.focus();
                  }}
                >
                  Clear
                </button>
              ) : null}
            </div>
            <div className="search-drawer-close-icon nes-pointer" onClick={onClose}>
              <RawSvg name="searchDrawerClose" />
            </div>
          </div>
          <div className="catagories-wrapper">
            {phase === "loading" ? (
              <div className="gIfLZZ">
                <RawSvg name="spinner" />
                <p className="searching-for">Searching &quot;{settled}&quot; ...</p>
              </div>
            ) : null}

            {phase === "idle" ? (
              <>
                {popularCoursesSection}
                {peopleSection}
              </>
            ) : null}

            {phase === "done" ? (
              <>
                {noResults ? (
                  <div className="hvSDrR">
                    <img src="/sites/codedex/images/character_gifs/search.gif" alt="searching gif" />
                    <p className="no-search-results">
                      Uh oh, we didn&apos;t find anything for <span>&quot;{settled}&quot;</span>
                    </p>
                  </div>
                ) : null}

                {courseMatches.length > 0 ? (
                  <div className="sc-ed19160e-0 iyIVOF">
                    <label className="catagory-label">courses</label>
                    <div className="results-wrapper">
                      {courseMatches.map((course) => (
                        <a
                          key={course.href}
                          href={srcLink(course.href)}
                          style={{ textDecoration: "none" }}
                        >
                          <div className="sc-3fe5e277-0 iRTPlK">
                            <div className="sc-7d9be0e9-0 fnyymv search-result-img-wrapper false">
                              <img src={course.img} alt="search result image" />
                            </div>
                            <div className="result-copy">
                              <p className="result-copy-header">{course.title}</p>
                              <p className="result-copy-subheader">{course.description}</p>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}

                {peopleMatches.length > 0 ? (
                  <div className="sc-ed19160e-0 iyIVOF">
                    <label className="catagory-label">people</label>
                    <div className="results-wrapper">
                      {peopleMatches.map((person, index) => (
                        <a
                          key={person.href}
                          href={srcLink(person.href)}
                          style={{ textDecoration: "none" }}
                        >
                          <div className="sc-3fe5e277-0 iRTPlK">
                            <div className="sc-7d9be0e9-0 fnyymv search-result-img-wrapper search-user-image">
                              <img src={person.avatar} alt="search result image" />
                              {index > 0 ? (
                                <div className="image-skeleton-loader" aria-hidden="true"></div>
                              ) : null}
                            </div>
                            <div className="result-copy">
                              <p className="result-copy-header">{person.name}</p>
                              <p className="result-copy-subheader">{person.username}</p>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}

                {noResults ? (
                  <>
                    {popularCoursesSection}
                    {peopleSection}
                  </>
                ) : null}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
