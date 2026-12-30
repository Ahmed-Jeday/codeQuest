import React, { useState } from "react";

import { useNavigate } from "react-router-dom";
import { srcLink } from "./data";
import { NAV_LINKS, POSTS, PROJECTS, SNOWFLAKES } from "./homepageData";
import { getAuthUser } from "./auth/authApi";
import { hasStartedAnyCourse, markCourseStarted } from "./courseProgress";
import  User  from "./user"
import Styles from "./Styles";
import Header from "./Header";
import Footer from "./Footer";
import "./codedex.css";
import "./custom.css";

/* ------------------------------------------------------------------ */
/*  Petits composants                                                  */
/* ------------------------------------------------------------------ */

function Snowflake({ size, color }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        d="M3 0h1v1H3zM1 1h1v1H1zM3 1h1v1H3zM5 1h1v1H5zM2 2h3v1H2zM0 3h3v1H0zM4 3h3v1H4zM2 4h3v1H2zM1 5h1v1H1zM3 5h1v1H3zM5 5h1v1H5zM3 6h1v1H3z"
        fill={color}
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.83317 6.6665H4.1665V8.33317H5.83317V9.99984H7.49984V11.6665H9.1665V13.3332H10.8332V11.6665H12.4998V9.99984H14.1665V8.33317H15.8332V6.6665H14.1665V8.33317H12.4998V9.99984H10.8332V11.6665H9.1665V9.99984H7.49984V8.33317H5.83317V6.6665Z"
        fill="#64748B"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M22 22h-2v-2h2v2Zm-2-2h-2v-2h2v2Zm-6-2H6v-2h8v2Zm4 0h-2v-2h2v2ZM6 16H4v-2h2v2Zm10 0h-2v-2h2v2ZM4 14H2V6h2v8Zm14 0h-2V6h2v8ZM6 6H4V4h2v2Zm10 0h-2V4h2v2Zm-2-2H6V2h8v2Z" />
    </svg>
  );
}

function ShopIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14 4V2H9.99999V4H5.00018V6H19.0002V4H14ZM18.9999 16H4.99994V12H2.99994V16V18L7.99975 18V22H9.99975V18H13.9998V20H10V22H13.9998V22H15.9998V18L20.9999 18V16L21 12H19V6H17V14H18.9999V16ZM5.00018 6V14H7.00018V6H5.00018Z"
      />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="post-icon"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9 2H5V4H3V6H1V12H3V14H5V16H7V18H9V20H11V22H13V20H15V18H17V16H19V14H21V12H23V6H21V4H19V2H15V4H13V6H11V4H9V2ZM9 4V6H11V8H13V6H15V4H19V6H21V12H19V14H17V16H15V18H13V20H11V18H9V16H7V14H5V12H3V6H5V4H9Z"
        fill="#64748B"
      />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="post-icon"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M22.0002 2H2.00024V3.99994H2V15.9999H4V4H20V15.9999H12V17.9999H10V19.9999H8V18H8.00024V16H8V15.9999H6V16H2.00024V18H6V21.9999H8H10V19.9999H12V17.9999H22V15.9999V4H22.0002V2Z"
        fill="#64748B"
      />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="post-icon"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14 5H12V9H6V11H4V17H6V15H12V19H14V17H16V15H18V13H20V11H18V9H16V7H14V5Z"
        fill="#64748B"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Bannière de vente                                                  */
/* ------------------------------------------------------------------ */

function SaleBanner({ onClose }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText("HOLIDAY2026");
    } catch (e) {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <aside className="sale-banner" aria-label="Holiday sale">
      <div className="sky sky-left" aria-hidden="true">
        {SNOWFLAKES.map((f, i) => (
          <span
            key={i}
            className="flake"
            style={{
              left: f.left,
              animationDelay: f.delay,
              animationDuration: f.duration,
            }}
          >
            <Snowflake size={f.size} color={f.color} />
          </span>
        ))}
      </div>

      <div className="sky sky-right" aria-hidden="true">
        {SNOWFLAKES.map((f, i) => (
          <span
            key={i}
            className="flake"
            style={{
              left: f.left,
              animationDelay: f.delay,
              animationDuration: f.duration,
            }}
          >
            <Snowflake size={f.size} color={f.color} />
          </span>
        ))}
      </div>

      <div className="inner">
        <div className="message">
          <span className="eyebrow">
            <Snowflake size={14} color="#FDE047" />
            Holiday Sale
          </span>
          <span className="dot" aria-hidden="true" />
          <p className="headline">
            <strong>25% off</strong> monthly &amp; annual Club
          </p>
        </div>

        <div className="actions">
          <span className="use-page">Use code</span>
          <button
            type="button"
            className="code nes-pointer"
            aria-label="Copy promo code HOLIDAY2026"
            onClick={copyCode}
          >
            {copied ? "COPIED!" : "HOLIDAY2026"}
            <span className="code-icon">
              <svg
                width="16"
                height="16"
                viewBox="0 0 8 8"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <path
                  d="M0 0h5v1H0zM0 1h1v4H0zM1 4h2v1H1zM4 1h1v1H4zM3 2h5v1H3zM3 3h1v5H3zM7 3h1v5H7zM4 7h3v1H4z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </button>

          <a className="cta nes-pointer" href={srcLink("/pricing")}>
            <span className="cta-face">
              Claim now
              <svg
                width="8"
                height="14"
                viewBox="6.6665 4.16675 6.6667 11.66665"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6.6665 15.8334L6.6665 14.1667L8.33317 14.1667L8.33317 15.8334L6.6665 15.8334ZM6.6665 4.16675L6.6665 5.83341L8.33317 5.83341L8.33317 4.16675L6.6665 4.16675ZM8.33317 5.83341L8.33317 7.50008L9.99984 7.50008L9.99984 5.83341L8.33317 5.83341ZM11.6665 9.16675L11.6665 7.50008L9.99984 7.50008L9.99984 9.16675L11.6665 9.16675ZM11.6665 10.8334L13.3332 10.8334L13.3332 9.16675L11.6665 9.16675L11.6665 10.8334ZM9.99984 12.5001L9.99984 10.8334L11.6665 10.8334L11.6665 12.5001L9.99984 12.5001ZM9.99984 12.5001L8.33317 12.5001L8.33317 14.1667L9.99984 14.1667L9.99984 12.5001Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>

      <button
        type="button"
        className="close nes-pointer"
        aria-label="Dismiss holiday sale banner"
        onClick={onClose}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"
            fill="#CBD5E1"
          />
        </svg>
      </button>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */


/* ------------------------------------------------------------------ */
/*  Carte post communauté                                              */
/* ------------------------------------------------------------------ */

function PostCard({ post }) {
  const firstParagraph = post.body[0];
    const excerpt =
        firstParagraph.length > 30
         ? `${firstParagraph.slice(0, 30).trimEnd()}...`
        : firstParagraph;

  return (
    <a href={srcLink(post.href)} className="post-link">
      <article className="post-card">
        <header className="post-header">
          <div className="post-images">
            <img src={post.avatar} alt="Profile Picture" className="author" />
            <img
              src={post.channelImage}
              alt="Community Picture"
              className="channel"
            />
          </div>
          <div className="post-names">
            <p className="author-name">
              {post.author}
              <span className="dot">.</span>
              <span>{post.time}</span>
            </p>
            <span className="community-name">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="11"
                height="11"
                viewBox="0 0 11 11"
                fill="none"
              >
                <path
                  d="M4 2.66602H6.66602V0H8V2.66602H10.666V4H8V6.66602H10.666V8H8V10.666H6.66602V8H4V10.666H2.66602V8H0V6.66602H2.66602V4H0V2.66602H2.66602V0H4V2.66602ZM4 4V6.66602H6.66602V4H4Z"
                  fill="#64748B"
                />
              </svg>
              {post.channel}
            </span>
          </div>
        </header>

        <p className="post-title">{post.title}</p>

        {post.image && (
          <div className="post-media">
            <img src={post.image} alt="post image" />
          </div>
        )}

        <div className="post-body">
          <p>{excerpt}</p>
        </div>

        <footer className="post-footer">
          <button className="post-action nes-pointer" aria-label="Like">
            <HeartIcon />
            <p className="button-num">{post.likes}</p>
          </button>
          <button className="post-action nes-pointer" aria-label="Comment">
            <CommentIcon />
            {post.comments > 0 && <p className="button-num">{post.comments}</p>}
          </button>
          <button className="post-action nes-pointer" aria-label="Share">
            <ShareIcon />
          </button>
        </footer>
      </article>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Carte projet                                                       */
/* ------------------------------------------------------------------ */

function ProjectCard({ project }) {
  return (
    <a href={srcLink(project.href)} className="project-link">
      <div className="project-card nes-pointer">
        <div className="project-image">
          <img src={project.image} alt={project.title} />
        </div>
        <div className="project-content">
          <div className="project-text">
            <p className="project-label">Tutorial</p>
            <p className="project-title">{project.title}</p>
          </div>
          <div className="project-tags">
            <span className="tag blue-tag">{project.tag}</span>
            <span className="diff-tag">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="19"
                viewBox="0 0 18 19"
                fill="none"
              >
                <rect
                  width="3"
                  height="3"
                  transform="matrix(1 0 0 -1 3 14)"
                  fill="#CBD5E1"
                />
                <rect
                  width="3"
                  height="6"
                  transform="matrix(1 0 0 -1 7.5 14)"
                  fill="#CBD5E1"
                />
                <rect
                  width="3"
                  height="9"
                  transform="matrix(1 0 0 -1 12 14)"
                  fill="#64748B"
                  fillOpacity="0.5"
                />
              </svg>
              <p>{project.level}</p>
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Homepage() {
  const navigate = useNavigate();
  const [bannerVisible, setBannerVisible] = useState(true);
  const [communityStart, setCommunityStart] = useState(0);
  const [user] = useState(() => getAuthUser());
  // Un utilisateur connecté qui n'a démarré aucun cours voit la carte de bienvenue.
  const [showWelcome, setShowWelcome] = useState(
    () => user !== null && !hasStartedAnyCourse(user),
  );

  const startCourse = () => {
    markCourseStarted(user);
    setShowWelcome(false);
    navigate("/java");
  };

  return (
    <div className="page">
      {bannerVisible && <SaleBanner onClose={() => setBannerVisible(false)} />}

      <div
        className="codedex chrome-scope"
        style={{ "--butter-bar-height": "0px" }}
      >
        <Header />
      </div>

      <main className="main">
        <h1>User Dashboard</h1>
      </main>

      <section className="dashboard">
        <div className="main-col">
          <div className="computer-message">
            <div className="computer-image">
              <img src="/sites/codedex/images/brand/bot/jinglebot.webp" alt="Codédex Bot Logo" />
            </div>
            <div className="message-bubble">
              <svg
                width="22"
                height="12"
                viewBox="0 0 22 12"
                fill="none"
                className="triangle-arrow"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2H10V4H8V6H6V8H4V10H2V12H20V10H18V8H16V6H14V4H12V2Z"
                  fill="#1E293B"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10 0H12V2H10V0ZM8 4V2H10V4H8ZM6 6V4H8V6H6ZM4 8V6H6V8H4ZM2 10H4V8H2V10ZM2 10V12H0V10H2ZM14 4H12V2H14V4ZM16 6H14V4H16V6ZM18 8H16V6H18V8ZM20 10H18V8H20V10ZM20 10H22V12H20V10Z"
                  fill="#475569"
                />
              </svg>
              <h1 className="typewriter">
                <span>
                  Open your Codédex Wrapped 2026 and share it on your socials!
                </span>
              </h1>
            </div>
          </div>

          <section className="jump-back">
            {showWelcome ? (
              <div className="welcome-card">
                <img
                  src="/sites/codedex/images/character_gifs/BWViimf.gif"
                  alt="characters walking"
                />
                <p className="welcome-text">
                  Welcome to <span translate="no">Codédex</span>!
                </p>
                <p className="welcome-cta">
                  Your coding journey awaits—but first let's find something to learn.
                </p>
                <button
                  type="button"
                  className="btn-primary nes-pointer"
                  onClick={startCourse}
                >
                  <span>Get Started</span>
                </button>
              </div>
            ) : (
              <>
                <h2 className="section-title">Jump back in</h2>
                <div className="course-card">
                  <div className="progress-row">
                    <progress value="2" max="100" aria-label="Course progress" />
                    <span>2%</span>
                  </div>
                  <p className="course-label">COURSE</p>
                  <p className="course-title">Java</p>
                  <p className="course-next">Next exercise: Hello World</p>
                  <div className="course-actions">
                    <a className="btn-primary nes-pointer" href={srcLink("/java")}>
                      Continue Learning
                    </a>
                    <a href={srcLink("/java")}>View course</a>
                  </div>
                </div>
              </>
            )}
          </section>

          <section className="community">
            <div className="label-wrapper">
              <label>Join the community</label>
              <a href={srcLink("/community")}>Go to Community</a>
            </div>

            <div className="post-carousel">
              <button
                type="button"
                className="carousel-arrow prev nes-pointer"
                aria-label="Previous community posts"
                onClick={() =>
                  setCommunityStart(
                    (current) => (current - 1 + POSTS.length) % POSTS.length
                  )
                }
              >
                <span aria-hidden="true">&lsaquo;</span>
              </button>

              <div className="post-viewport">
                <div className="post-track">
                  {[-1, 0, 1, 2].map((offset) => {
                    const post =
                      POSTS[(communityStart + offset + POSTS.length) % POSTS.length];
                    return <PostCard key={`${offset}-${post.id}`} post={post} />;
                  })}
                </div>
              </div>

              <button
                type="button"
                className="carousel-arrow next nes-pointer"
                aria-label="Next community posts"
                onClick={() =>
                  setCommunityStart((current) => (current + 1) % POSTS.length)
                }
              >
                <span aria-hidden="true">&rsaquo;</span>
              </button>
            </div>
          </section>

          <section className="projects">
            <div className="title-row">
              <p>Browse new project tutorials</p>
              <a href={srcLink("/projects")}>
                <p className="all nes-pointer">See all</p>
              </a>
            </div>

            <div className="project-card-container">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.href} project={project} />
              ))}
            </div>
          </section>
        </div>

        <aside className="sidebar">
          <User />
          <div className="wrapped-card">
            <p className="wrapped-kicker">CODÉDEX PRESENTS</p>
            <p className="wrapped-title">
              WRAPPED
              <br />
              <span>2026</span>
            </p>
            <p>
              Your year in code is ready: XP, streaks, top courses, badges, and
              more!
            </p>
            <button type="button" className="wrapped-btn nes-pointer">
              ▸ Open your Wrapped
            </button>
          </div>
        </aside>
      </section>
        <div className="codedex chrome-scope">
          <Footer />
        </div>
      <Styles />
    </div>
   
  );
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */

