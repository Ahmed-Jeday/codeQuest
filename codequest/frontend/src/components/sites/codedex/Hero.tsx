/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import RawSvg from "./RawSvg";
import SignupPage from "./auth/SignupPage.tsx";
import "./codecampus-promo.css";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-speed]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      for (const layer of layers) {
        const speed = Number(layer.dataset.speed ?? "0");
        layer.style.transform = `translate3d(0px, ${y * -speed}px, 0px)`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="sc-85f9c0be-0 gLruEU" ref={heroRef} id="hero">
        <div className="sc-85f9c0be-1 jLnswE">
          <div className="sc-85f9c0be-2 cqoErA">
            <h2 className="sc-85f9c0be-3 hOJAPF">START YOUR</h2>
            <img
              src="/sites/codedex/images/homepage/LandingPage_Text.gif"
              alt="Coding Adventure"
              className="sc-85f9c0be-4 irTbuE"
            />
          </div>
          <h2 className="sc-85f9c0be-5 jZqqZP">
            The most fun and beginner-friendly way to learn to code. ⋆˙⟡
          </h2>
          <button
            className="sc-4b10e30-0 cljkZW  nes-pointer "
            onClick={() => setShowSignup(true)}
          >
            <span className="before"></span>
            <span className="btn-content">Get started</span>
            <span className="after"></span>
          </button>
          <div className="sc-85f9c0be-15 jneYGB">
            <p>SUPPORTED BY</p>
            <div className="images">
              <RawSvg name="githubLogo" />
              <img
                src="/sites/codedex/images/homepage/csta.png"
                alt="csta"
                className="csta"
                style={{ opacity: 0.6 }}
              />
              <RawSvg name="nyStateLogo" />
            </div>
          </div>
        </div>
        <div className="sc-85f9c0be-6 dWEbIM">
          <div
            className="sc-85f9c0be-8 sc-85f9c0be-9 cOoPwD hVbEQE"
            data-speed="-0.6"
            style={{ transform: "translate3d(0px, 0px, 0px)" }}
          ></div>
          <div
            className="sc-85f9c0be-8 sc-85f9c0be-10 cOoPwD ipQSkd"
            data-speed="-0.5"
            style={{ transform: "translate3d(0px, 0px, 0px)" }}
          ></div>
          <div
            className="sc-85f9c0be-8 sc-85f9c0be-11 cOoPwD kPQHbE"
            data-speed="-0.3"
            style={{ transform: "translate3d(0px, 0px, 0px)" }}
          ></div>
          <div
            className="sc-85f9c0be-7 sc-85f9c0be-12 kggZAq fZKXoQ"
            data-speed="-0.3"
            style={{ transform: "translate3d(0px, 0px, 0px)" }}
          ></div>
          <div
            className="sc-85f9c0be-8 sc-85f9c0be-13 cOoPwD ebotyw"
            data-speed="0"
            style={{ transform: "translate3d(0px, 0px, 0px)" }}
          ></div>
          <div className="sc-85f9c0be-14 geptXq"></div>
        </div>
        {showSignup ? (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1000,
              overflowY: "auto",
              background: "#0b1120",
            }}
          >
            <button
              type="button"
              onClick={() => setShowSignup(false)}
              aria-label="Close signup"
              style={{
                position: "fixed",
                top: "1rem",
                right: "1rem",
                zIndex: 1001,
                padding: "0.4rem 0.75rem",
                borderRadius: "0.375rem",
                border: "1px solid #475569",
                background: "#1e293b",
                color: "#f8fafc",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
            <SignupPage />
          </div>
        ) : null}
      </div>
      <section className="codecampus-promo-wrap" aria-label="CodeCampus">
        <Link className="codecampus-promo" to="/codecampus">
          <span className="codecampus-promo-icon">
            <img
              src="/sites/codedex/images/codecampus-university.svg"
              width={48}
              height={48}
              alt=""
            />
          </span>
          <span className="codecampus-promo-copy">
            <span className="codecampus-promo-eyebrow">FOR CLASSROOMS</span>
            <strong>Bring your classroom to CodeCampus</strong>
            <span>Virtual  rooms with live student progress.</span>
          </span>
          <span className="codecampus-promo-action">
            Explore CodeCampus <span aria-hidden="true">→</span>
          </span>
        </Link>
      </section>
    </>
  );
}
