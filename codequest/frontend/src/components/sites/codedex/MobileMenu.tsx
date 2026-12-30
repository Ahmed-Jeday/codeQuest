import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  COMMUNITY_LINKS,
  MOBILE_LEARN_LINKS,
  PRACTICE_LINKS,
  srcLink,
} from "./data";
import type { LinkItem } from "./data";
import RawSvg from "./RawSvg";

type MobileTab = "learn" | "practice" | "community";

const TAB_CONFIG: Record<MobileTab, { title: string; links: LinkItem[] }> = {
  learn: { title: "Learn", links: MOBILE_LEARN_LINKS },
  practice: { title: "Practice", links: PRACTICE_LINKS },
  community: { title: "Community", links: COMMUNITY_LINKS },
};

const DROPDOWN_TABS: { id: MobileTab; label: string; icon: "menuLearnIcon" | "menuPracticeIcon" | "menuCommunityIcon" }[] = [
  { id: "learn", label: "Learn", icon: "menuLearnIcon" },
  { id: "practice", label: "Practice", icon: "menuPracticeIcon" },
  { id: "community", label: "Community", icon: "menuCommunityIcon" },
];

export default function MobileMenu({
  onClose,
  onToggleTheme,
}: {
  onClose: () => void;
  onToggleTheme?: () => void;
}) {
  const navigate = useNavigate();
  const [tab, setTab] = useState<MobileTab | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const active = tab ? TAB_CONFIG[tab] : null;

  return (
    <div
      className="sc-68da87df-0 bHFmdU"
      style={tab ? { paddingBottom: "16px" } : undefined}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="outer-mobile-nav-wrapper"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className="inner-mobile-nav-wrapper ">
          <div className="mobile-tabs-header">
            <div className="close-btn nes-pointer" onClick={onClose}>
              <RawSvg name="menuClose" />
            </div>
            <p>{active ? active.title : "Menu"}</p>
          </div>
          <div className="tabs-list">
            {active ? (
              <div className="sc-8ed0a14d-0 cuPOix">
                <div className="back-button nes-pointer" onClick={() => setTab(null)}>
                  <RawSvg name="backChevron" />
                  Back to menu
                </div>
                <div className="link-container">
                  {active.links.map((link) => (
                    <a key={link.href + link.label} href={srcLink(link.href)} onClick={onClose}>
                      <div className="link nes-pointer">
                        <p>{link.label}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {DROPDOWN_TABS.map((item) => (
                  <div className="sc-6270310b-0 stFLD dropdown-tab" key={item.id}>
                    <button onClick={() => setTab(item.id)}>
                      <span className="name-container">
                        <span className="svg-icon-holder">
                          <RawSvg name={item.icon} />
                        </span>
                        {item.label}
                      </span>
                      <span className="icon-container">
                        <RawSvg name="menuChevron" />
                      </span>
                    </button>
                  </div>
                ))}
                <div className="sc-bd7b739c-0 eGyNjD">
                  <button
                    onClick={() => {
                      onClose();
                      navigate("/codecampus");
                    }}
                  >
                    <span className="svg-icon-holder">
                      <img
                        src="/sites/codedex/images/codecampus-university.svg"
                        width={20}
                        height={20}
                        alt=""
                      />
                    </span>
                    CodeCampus
                  </button>
                </div>
                <div className="sc-bd7b739c-0 eGyNjD">
                  <button onClick={() => window.location.assign(srcLink("/pricing"))}>
                    <span className="svg-icon-holder">
                      <RawSvg name="menuPricingIcon" />
                    </span>
                    Pricing
                  </button>
                </div>
                <div className="sc-bd7b739c-0 eGyNjD">
                  <button type="button" onClick={onToggleTheme}>
                    <span className="svg-icon-holder">
                      <RawSvg name="menuThemeIcon" />
                    </span>
                    Switch theme
                  </button>
                </div>
                <div className="sc-bd7b739c-0 eGyNjD">
                  <button
                    onClick={() => {
                      onClose();
                      navigate("/login");
                    }}
                  >
                    <span className="svg-icon-holder">
                      <RawSvg name="menuSignInIcon" />
                    </span>
                    Sign in
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
