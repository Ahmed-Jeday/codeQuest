/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { FOOTER_COLUMNS, srcLink } from "./data";
import RawSvg from "./RawSvg";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/codedex.io", icon: "instagram" },
  { label: "Twitter", href: "https://twitter.com/codedex_io", icon: "twitter" },
  { label: "GitHub", href: "https://github.com/codedex-io", icon: "github" },
  { label: "YouTube", href: "https://www.youtube.com/@codedex", icon: "youtube" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/codedex", icon: "linkedin" },
  { label: "TikTok", href: "https://www.tiktok.com/@codedex.io", icon: "tiktok" },
  {
    label: "Spotify",
    href: "https://open.spotify.com/show/2vM9NL2O8FanNcO4Y9nuTG?si=289f0227743b45cf",
    icon: "spotify",
  },
  { label: "Discord", href: "https://discord.gg/vSKEhP9fY2", icon: "discord" },
];

export default function Footer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const playPronunciation = () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.currentTime = 0;
    } catch {
      /* audio not seekable yet */
    }
    const attempt = audio.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => undefined);
  };

  return (
    <footer className="sc-9fffabdf-0 ePGsKJ" style={{ marginTop: "0rem" }}>
      <div className="outer-app-container-div">
        <div className="sc-b8ad7ba-0 hLnGnR">
          <div className="inner-footer-container">
            <div className="sc-e1dc0957-0 ejfTYu">
              <div className="logo-container">
                <div className="logo">
                  <audio
                    ref={audioRef}
                    src="/sites/codedex/audio/codedex_pronunciation.mp3"
                    className="codedex-pronouncing-sound"
                  ></audio>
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
                  <span className="nes-pointer" onClick={playPronunciation}>
                    <RawSvg name="footerSpeaker" />
                  </span>
                </div>
                <div className="love-text">
                  <p>Made with</p>
                  <RawSvg name="footerHeart" />
                  <p>in Brooklyn, NY</p>
                </div>
              </div>
            </div>

            <div className="sc-7dce2510-0 gJiZJo">
              {FOOTER_COLUMNS.map((column, index) => (
                <div className={column.className} key={index}>
                  <div className="row-title">
                    <p>{column.title}</p>
                  </div>
                  <div className="links">
                    {column.links.map((link) => (
                      <a
                        key={`${link.href}-${link.label}`}
                        target="_blank"
                        rel="noreferrer"
                        href={srcLink(link.href)}
                      >
                        <span className="nes-pointer">{link.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="sc-910a4b4a-0 dImgbE">
              <div className="footer-bottom-text">
                <p>© 2026{"  "}Niteowl, Inc.</p>
                <a target="_blank" rel="noreferrer" href={srcLink("/terms")}>
                  <p className="nes-pointer">Terms</p>
                </a>
                <a target="_blank" rel="noreferrer" href={srcLink("/privacy")}>
                  <p className="nes-pointer">Privacy Policy</p>
                </a>
              </div>
              <div className="social-logo-container">
                {SOCIAL_LINKS.map((social) => {
                  if (social.icon === "tiktok") {
                    return (
                      <a key={social.icon} target="_blank" rel="noreferrer" href={social.href}>
                        <i className="nes-icon tiktok icon-hover nes-pointer">
                          <img
                            src="/sites/codedex/images/socials/tiktok.png"
                            alt="tiktok logo"
                            style={{ marginBottom: "0.5rem" }}
                          />
                        </i>
                      </a>
                    );
                  }
                  if (social.icon === "spotify") {
                    return (
                      <a key={social.icon} target="_blank" rel="noreferrer" href={social.href}>
                        <i className="nes-icon icon-hover nes-pointer">
                          <img
                            src="/sites/codedex/images/socials/spotify.png"
                            alt="spotify logo"
                            style={{ marginBottom: "0.5rem", transform: "scale(1.05)" }}
                          />
                        </i>
                      </a>
                    );
                  }
                  if (social.icon === "discord") {
                    return (
                      <a key={social.icon} target="_blank" rel="noreferrer" href={social.href}>
                        <i className="nes-icon icon-hover nes-pointer">
                          <img
                            src="/sites/codedex/images/socials/discord.png"
                            alt="discord logo"
                            style={{ marginBottom: "0.5rem", transform: "scale(1.3)" }}
                          />
                        </i>
                      </a>
                    );
                  }
                  return (
                    <a key={social.icon} target="_blank" rel="noreferrer" href={social.href}>
                      <i className={`nes-icon ${social.icon} icon-hover nes-pointer`}></i>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
