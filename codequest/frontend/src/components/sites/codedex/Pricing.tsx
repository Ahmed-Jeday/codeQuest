/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { srcLink } from "./data";
import RawSvg from "./RawSvg";

const EXPLORER_BENEFITS = [
  "Start learning Python, HTML, CSS & more",
  "Create and share projects in Builds",
  "Join a community of 2m+ learners",
];

const CLUB_BENEFITS = [
  "Unlock all courses and learning paths",
  "Earn certificates in popular languages",
  "Build a portfolio that gets you hired",
  "Get unstuck fast with real mentor support",
  "Unlimited AI access for learning and building",
];

const LIFE_BENEFITS = [
  "Lifetime access, never pay again",
  "All future courses and updates included",
  'Rare "Club 4 Life" badge on your profile',
  "Support your favorite learning platform",
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <div className="sc-6356a372-0 OBXty club-tier-list">
      <div className="copy-section">
        <h2>Join the Club!</h2>
        <p>
          Unlock your full potential with our tailored plans designed for <br /> every stage of our
          coding journey. <span className="nes-pointer">Compare features</span>
        </p>
      </div>
      <div className="club-toggeler">
        <div
          className={`sc-903a765-0 ${yearly ? "kKIBKE" : "lblcKQ"} nes-pointer`}
          onClick={() => setYearly((current) => !current)}
        >
          <button className="slider"></button>
          <button
            className={yearly ? "active" : "inactive"}
            onClick={(event) => {
              event.stopPropagation();
              setYearly(true);
            }}
          >
            Yearly
          </button>
          <button
            className={yearly ? "inactive" : "active"}
            onClick={(event) => {
              event.stopPropagation();
              setYearly(false);
            }}
          >
            Monthly
          </button>
        </div>
      </div>
      <div className="tier-list">
        <div className="sc-44678870-0 laMlpe">
          <div className="sc-a73a89e6-1 hOlZS inner-container">
            <div className="pricing">
              <div className="price-info">
                <p className="label-free">Explorer</p>
                <p className="price-free">
                  Free <span>forever</span>
                </p>
              </div>
              <div className="price-image">
                <img src="/sites/codedex/images/pricing/boy-working.svg" alt="tier image" />
              </div>
            </div>
            <p className="description">
              Explore the world of coding with basic access to our learning content and community.
            </p>
            <a href={srcLink("/signup")} style={{ all: "unset" }}>
              <button className="sc-4b10e30-0 cOTAuk  nes-pointer ">
                <span className="before"></span>
                <span className="btn-content">Start for free</span>
                <span className="after"></span>
              </button>
            </a>
            <div className="benefits-container">
              {EXPLORER_BENEFITS.map((benefit) => (
                <p className="benefit" key={benefit}>
                  <RawSvg name="benefitCheck" /> <span>{benefit}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="sc-44678870-0 laMlpe paid-teir">
          <div className="paid-icon paid">
            <p>{yearly ? "Save 60%" : "Popular"}</p>
          </div>
          <div className="sc-a73a89e6-1 dBThgV inner-container">
            <div className="pricing">
              <div className="price-info">
                <p className="label-club">CLUB</p>
                <p className="price-free">
                  {yearly ? "$9.99" : "$24.99"} <span>/ month</span>
                </p>
              </div>
              <div className="price-image">
                <img src="/sites/codedex/images/pricing/girl-working.svg" alt="tier image" />
              </div>
            </div>
            <p className="description">
              Go from beginner to job-ready with expert guidance, real projects, and a community
              cheering you on.
            </p>
            <a href={srcLink("/signup")} style={{ all: "unset" }}>
              <button className="sc-4b10e30-0 cljkZW  nes-pointer ">
                <span className="before"></span>
                <span className="btn-content">Join Club</span>
                <span className="after"></span>
              </button>
            </a>
            <div className="benefits-container">
              <p className="benefit-copy">
                Everything in <strong>Explorer</strong>, plus...
              </p>
              {CLUB_BENEFITS.map((benefit) => (
                <p className="benefit" key={benefit}>
                  <RawSvg name="benefitCheck" /> <span>{benefit}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="sc-44678870-0 laMlpe">
          <div className="paid-icon lifer">
            <p>Going fast 🔥</p>
          </div>
          <div className="sc-a73a89e6-1 bduZHB inner-container">
            <div className="pricing">
              <div className="price-info">
                <p className="label-club">CLUB 4 LIFE</p>
                <p className="price-free">
                  $399 <span>one-time</span>
                </p>
              </div>
              <div className="price-image">
                <img src="/sites/codedex/images/pricing/classroom.svg" alt="tier image" />
              </div>
            </div>
            <p className="description">
              Get everything in Club forever with a single payment. No subscription, no renewals.
              While offer lasts.
            </p>
            <a href={srcLink("/signup")} style={{ all: "unset" }}>
              <button className="sc-4b10e30-0 chwrwA  nes-pointer ">
                <span className="before"></span>
                <span className="btn-content">Join 4 Life</span>
                <span className="after"></span>
              </button>
            </a>
            <div className="benefits-container">
              <p className="benefit-copy">
                Everything in <strong>Club</strong>, plus...
              </p>
              {LIFE_BENEFITS.map((benefit) => (
                <p className="benefit" key={benefit}>
                  <RawSvg name="benefitCheck" /> <span>{benefit}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="teachers-action">
        Are you a teacher and want to bring Codédex Club to your classroom?{" "}
        <a href={srcLink("/educators")}>Explore education plans</a>
      </p>
    </div>
  );
}
