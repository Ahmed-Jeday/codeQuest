import { useEffect, useRef, useState } from "react";
import RawSvg from "./RawSvg";

const STATS = [
  { color: "rgb(234, 179, 8)", from: 1.7, to: 2.3, label: "m+", caption: "Learners", decimals: 1 },
  { color: "rgb(132, 204, 22)", from: 138, to: 190, label: "+", caption: "Countries", decimals: 0 },
  { color: "rgb(139, 92, 246)", from: 6, to: 8, label: "m+", caption: "Exercises completed", decimals: 0 },
  { color: "rgb(236, 72, 153)", from: 123, to: 170, label: "k+", caption: "Builds", decimals: 0 },
];

export default function CommunityVideo() {
  const [playing, setPlaying] = useState(false);
  const [values, setValues] = useState<number[]>(() => STATS.map((stat) => stat.from));
  const videoRef = useRef<HTMLVideoElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  const handlePlay = () => {
    if (playing) return;
    const video = videoRef.current;
    if (!video) return;
    setPlaying(true);
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => setPlaying(false));
    }
  };

  const stopPlaying = () => setPlaying(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    let frame = 0;
    let timer = 0;

    const animate = () => {
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setValues(STATS.map((stat) => stat.to));
        return;
      }
      const duration = 1800;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValues(STATS.map((stat) => stat.from + (stat.to - stat.from) * eased));
        if (progress < 1) {
          frame = window.requestAnimationFrame(step);
        } else {
          setValues(STATS.map((stat) => stat.to));
        }
      };
      frame = window.requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === "undefined") {
      timer = window.setTimeout(animate, 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            timer = window.setTimeout(animate, 250);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="sc-605ff7b9-0 cLfJou">
      <h3>Join over a million learners in a journey through the world of programming</h3>
      <div
        className={`sc-54093850-0 YGlIk video-wrapper nes-pointer${playing ? " playing" : ""}`}
        onClick={handlePlay}
      >
        <video
          ref={videoRef}
          preload="metadata"
          poster="/sites/codedex/images/homepage/video-poster.webp"
          playsInline
          controls={playing}
          className={playing ? "playing" : ""}
          onPause={stopPlaying}
          onEnded={stopPlaying}
        >
          <source src="/sites/codedex/video/homepage/v1video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className={`play-btn nes-pointer ${playing ? "hidden" : ""}`}>
          <RawSvg name="playIcon" />
        </div>
      </div>
      <div className="stats-wrapper">
        <div className="sc-ea824194-0 JmIUg site-stats" ref={statsRef}>
          {STATS.map((stat, index) => (
            <div className="counter" key={stat.caption}>
              <p className="number" style={{ color: stat.color }}>
                <span>{values[index].toFixed(stat.decimals)}</span>
                <span className="num-label">{stat.label}</span>
              </p>
              <p className="label">{stat.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
