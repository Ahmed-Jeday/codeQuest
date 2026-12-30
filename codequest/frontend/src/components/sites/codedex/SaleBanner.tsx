import { useEffect, useRef, useState } from "react";
import { copyText, srcLink } from "./data";
import RawSvg from "./RawSvg";

const PROMO_CODE = "HOLIDAY2026";

export default function SaleBanner({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    await copyText(PROMO_CODE);
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="cdpcpS">
        {open ? (
          <aside aria-label="Holiday sale" className="fsfkah kIloDC">
            <div className="sky sky-left" aria-hidden="true">
              <RawSvg name="flake0" />
              <RawSvg name="flake1" />
              <RawSvg name="flake2" />
              <RawSvg name="flake3" />
            </div>
            <div className="sky sky-right" aria-hidden="true">
              <RawSvg name="flakeRight0" />
              <RawSvg name="flakeRight1" />
              <RawSvg name="flakeRight2" />
              <RawSvg name="flakeRight3" />
            </div>
            <div className="inner">
              <div className="message">
                <span className="eyebrow">
                  <RawSvg name="eyebrowStar" />
                  Holiday Sale
                </span>
                <span className="dot" aria-hidden="true"></span>
                <p className="headline">
                  <strong>25% off</strong> monthly &amp; annual Club
                </p>
              </div>
              <div className="actions">
                <span className="use-code">Use code</span>
                <button
                  type="button"
                  className={`code nes-pointer${copied ? " copied" : ""}`}
                  aria-label="Copy promo code HOLIDAY2026"
                  onClick={handleCopy}
                >
                  {PROMO_CODE}
                  <span className="code-icon">
                    <RawSvg name="copyIcon" />
                  </span>
                  {copied ? " Copied" : null}
                </button>
                <a className="cta nes-pointer" href={srcLink("/pricing")}>
                  <span className="cta-face">
                    Claim now
                    <RawSvg name="claimArrow" />
                  </span>
                </a>
              </div>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? "Promo code copied to clipboard" : ""}
            </span>
            <button
              type="button"
              className="close nes-pointer"
              aria-label="Dismiss holiday sale banner"
              style={{ color: "rgb(203, 213, 225)" }}
              onClick={onClose}
            >
              <RawSvg name="bannerClose" />
            </button>
          </aside>
        ) : null}
      </div>
      <div className="kUVDmN"></div>
    </>
  );
}
