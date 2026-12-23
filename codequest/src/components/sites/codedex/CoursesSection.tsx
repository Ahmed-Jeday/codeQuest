/* eslint-disable @next/next/no-img-element */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ALL_COURSES,
  COURSE_CATEGORIES,
  COURSE_CATEGORY_NAMES,
  isLocalPath,
  srcLink,
} from "./data";
import type { Course, CourseCategory } from "./data";
import RawSvg from "./RawSvg";

function CourseCard({ course }: { course: Course }) {
  const card = (
    <div className="sc-4b8c3e35-0 hgtPUn nes-pointer">
      <div className="sc-a73a89e6-1 hOlZS bottom-card" style={{ width: "368px" }}>
          <div className="sc-a73a89e6-1 cQezfr top-card">
            <div className="image-container">
              {course.isNew ? <span className="new-tag">NEW!</span> : null}
              <img src={course.img} alt="course banner image" />
            </div>
            <div className="content-container">
              <p className="course-number">Course </p>
              <p className="course-title">{course.title}</p>
              <p className="description">{course.description}</p>
            </div>
            <div className="stats-container">
              <div className="tags">
                <div className="diff-tag">
                  <RawSvg name={course.level === "BEGINNER" ? "diffIconEasy" : "diffIconMid"} />
                  <p>{course.level}</p>
                </div>
                {course.certificate ? (
                  <div className="diff-tag cert-tag">
                    <RawSvg name="certIcon" />
                    <p>CERTIFICATE</p>
                  </div>
                ) : null}
              </div>
            </div>
            <div className="sc-a73a89e6-0 dZhqiU"></div>
          </div>
        </div>
    </div>
  );

  if (isLocalPath(course.href)) {
    return <Link to={course.href}>{card}</Link>;
  }

  return <a href={srcLink(course.href)}>{card}</a>;
}

export default function CoursesSection() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>("Popular");

  const trimmedQuery = query.trim();

  const searchResults = useMemo<Course[]>(() => {
    if (!trimmedQuery) return [];
    const q = trimmedQuery.toLowerCase();
    return ALL_COURSES.filter(
      (course) =>
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.level.toLowerCase().includes(q),
    );
  }, [trimmedQuery]);

  const courses = trimmedQuery ? searchResults : COURSE_CATEGORIES[selectedCategory];
  const noResults = trimmedQuery.length > 0 && searchResults.length === 0;

  return (
    <div className="sc-64bb8d73-0 dRXCkE">
      <div className="courses-title">
        <div className="header-course-text">
          <p className="header">Guided paths for your goals in tech</p>
          <p className="sc-4b3c2928-0 izrZzo python-typewriter">
            <span className="sc-4b3c2928-1 gUvaeb">Guided paths for your goals in tech</span>
          </p>
        </div>
        <p className="sub-text">
          Create your own web apps, analyze data, or understand the foundations of AI (and more!)
          with beginner-friendly courses handcrafted by industry experts and educators.
        </p>
      </div>

      <div className="sc-54093850-0 YGlIk tags-and-courses">
        <div className="sc-462d7e5c-0 clLXpB">
          <div className="sc-3a5f642c-0 kWFGao search-tags-wrapper">
            <div className="search-wrapper false">
              <div>
                <div className="sc-47ef898a-0 bbXSLh sc-d28447c3-0 cCKrnt">
                  <RawSvg name="courseSearchIcon" />
                  <input
                    placeholder="Search..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    aria-label="Search courses"
                  />
                  <button
                    className="clear-button nes-pointer"
                    style={{
                      opacity: query ? 1 : 0,
                      cursor: query ? "pointer" : "text",
                    }}
                    onClick={() => setQuery("")}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
            <div className="line"></div>
            <div className="sc-269ebe8a-0 imLuQV">
              <div className="inner-wrapper">
                <div className="sc-72a5e89-0 jKswUk nes-pointer  All">
                  <p>All</p>
                </div>
                {COURSE_CATEGORY_NAMES.map((category) => (
                  <div
                    key={category}
                    className={`sc-72a5e89-0 jKswUk nes-pointer${
                      selectedCategory === category ? " tag-selected" : ""
                    } ${category}`}
                    onClick={() => {
                      setSelectedCategory(category);
                      setQuery("");
                    }}
                  >
                    <p>{category}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {noResults ? (
            <div className="course-list course-list-flex">
              <div className="top-copy">
                <img
                  src="/sites/codedex/images/character_gifs/search.gif"
                  alt="searching gif"
                />
                <p className="no-results-copy">
                  Oh no! We couldn&apos;t find anything for <strong>&quot;{trimmedQuery}&quot;</strong>.{" "}
                  <br />
                  Try searching for something else, or explore our other courses.
                </p>
              </div>
            </div>
          ) : (
            <div className={`course-list ${trimmedQuery ? "false" : "null"}`}>
              {courses.map((course) => (
                <CourseCard key={`${course.href}-${course.title}`} course={course} />
              ))}
            </div>
          )}
        </div>

        <div className="btn-wrapper">
          <a href={srcLink("/courses")} style={{ textDecoration: "none" }}>
            <button className="sc-4b10e30-0 chwrwA  nes-pointer ">
              <span className="before"></span>
              <span className="btn-content">
                Explore All Courses <RawSvg name="coursesArrow" />
              </span>
              <span className="after"></span>
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
