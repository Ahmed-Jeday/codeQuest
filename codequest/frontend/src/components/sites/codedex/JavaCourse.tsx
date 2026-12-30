"use client";

import "./java.css";
import "./java-light.css";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Footer from "./Footer";
import Header from "./Header";
import JavaChapterAccordion from "./JavaChapterAccordion";
import type { JavaTheme } from "./JavaChapterIcon";
import { JavaCertificateModal, JavaCutsceneModal } from "./JavaModals";
import { JavaBuild, JavaHero, JavaJoin, JavaLumiMessage, JavaTrusted } from "./JavaSections";
import JavaSidebar, {
  JavaBadgesCard,
  JavaCheatSheetsCard,
  JavaNeedHelpCard,
  JavaProgressCard,
  JavaUserCard,
} from "./JavaSidebar";
import MobileMenu from "./MobileMenu";
import SearchDrawer from "./SearchDrawer";
import { srcLink } from "./data";
import { fetchJavaChapters } from "./courseApi";
import {
  JAVA_CERT_IMAGE,
  JAVA_CHECKPOINT_PROJECTS,
  JAVA_CHAPTERS,
  JAVA_DEFAULT_OPEN_CHAPTER,
  JAVA_LUMI_URL,
  JAVA_MOBILE_TABS,
} from "./java-data";
import type { JavaChapter, JavaMobileTab } from "./java-data";

const COLOR_MODE_KEY = "colorMode";

/**
 * Tiny external store around localStorage.colorMode (the key the source reads
 * and writes when the moon/sun header toggle is clicked). useSyncExternalStore
 * keeps the server snapshot dark and picks up the stored mode after hydration.
 */
let memoryColorMode: JavaTheme | null = null;
const colorModeListeners = new Set<() => void>();

function getColorModeSnapshot(): JavaTheme {
  try {
    return window.localStorage.getItem(COLOR_MODE_KEY) === "light" ? "light" : "dark";
  } catch {
    return memoryColorMode ?? "dark";
  }
}

function getServerColorModeSnapshot(): JavaTheme {
  return "dark";
}

function subscribeColorMode(onStoreChange: () => void): () => void {
  colorModeListeners.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    colorModeListeners.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function writeColorMode(next: JavaTheme): void {
  memoryColorMode = next;
  try {
    window.localStorage.setItem(COLOR_MODE_KEY, next);
  } catch {
    /* storage unavailable: fall back to the in-memory value */
  }
  colorModeListeners.forEach((listener) => listener());
}

export default function JavaCourse() {
  const theme = useSyncExternalStore(subscribeColorMode, getColorModeSnapshot, getServerColorModeSnapshot);
  const [openChapters, setOpenChapters] = useState<Set<number>>(
    () => new Set<number>([JAVA_DEFAULT_OPEN_CHAPTER]),
  );
  const [buildIndex, setBuildIndex] = useState(0);
  const [mobileTab, setMobileTab] = useState<JavaMobileTab>("Chapters");
  const [cutsceneOpen, setCutsceneOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(0);
  const [certOpen, setCertOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Les chapitres viennent de course_db via course-service ; le contenu
  // statique sert de secours tant que la requête n'a pas abouti (ou si le
  // service est indisponible).
  const [chapters, setChapters] = useState<JavaChapter[]>(JAVA_CHAPTERS);

  useEffect(() => {
    let cancelled = false;
    fetchJavaChapters()
      .then((data) => {
        if (!cancelled && data.length > 0) setChapters(data);
      })
      .catch(() => {
        /* course-service indisponible : on garde le contenu de secours */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleTheme = useCallback(() => {
    writeColorMode(theme === "dark" ? "light" : "dark");
  }, [theme]);

  const toggleChapter = useCallback((index: number) => {
    setOpenChapters((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }, []);

  const openCutscene = useCallback(() => {
    setSelectedProject(0);
    setCutsceneOpen(true);
  }, []);
  const closeCutscene = useCallback(() => setCutsceneOpen(false), []);
  const openCertificate = useCallback(() => setCertOpen(true), []);
  const closeCertificate = useCallback(() => setCertOpen(false), []);

  const startProject = useCallback((index: number) => {
    const project = JAVA_CHECKPOINT_PROJECTS[index] ?? JAVA_CHECKPOINT_PROJECTS[0];
    window.location.assign(srcLink(`/java/checkpoint-project/${project.slug}`));
  }, []);

  const askLumi = useCallback(() => {
    window.location.assign(JAVA_LUMI_URL);
  }, []);

  const openSearch = useCallback(() => {
    setMenuOpen(false);
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openMenu = useCallback(() => {
    setSearchOpen(false);
    setMenuOpen(true);
  }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Lock page scrolling while a full-screen modal is open.
  useEffect(() => {
    if (!cutsceneOpen && !certOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [cutsceneOpen, certOpen]);

  // Escape closes the certificate lightbox.
  useEffect(() => {
    if (!certOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCertOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [certOpen]);

  const accordionProps = {
    chapters,
    theme,
    openChapters,
    onToggleChapter: toggleChapter,
    onChooseProject: openCutscene,
    onOpenCertificate: openCertificate,
    certImage: JAVA_CERT_IMAGE,
  };

  return (
    <div className="codedex codedex-java" data-theme={theme}>
      <Header
        onOpenSearch={openSearch}
        onOpenMenu={openMenu}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      {searchOpen ? <SearchDrawer onClose={closeSearch} /> : null}
      {menuOpen ? <MobileMenu onClose={closeMenu} onToggleTheme={toggleTheme} /> : null}

      <JavaHero />

      <div className="sc-aefa0afd-2 dRTIWw app-container">
        {/* Desktop: chapter accordion + Lumi on the left, progress cards on the right */}
        <div className="sc-aefa0afd-0 eYWpzk">
          <div className="sc-5b69b682-0 iOJrIn">
            <JavaChapterAccordion variant="desktop" {...accordionProps} />
            <JavaLumiMessage variant="desktop" onAsk={askLumi} />
          </div>
          <JavaSidebar theme={theme} />
        </div>

        {/* Mobile: Chapters / Progress / Resources tabs */}
        <div className="sc-aefa0afd-1 QFVMh">
          <div className="sc-a57e8491-0 dPkSQM">
            <div className="sc-b19c2292-0 gEmyNo nes-pointer">
              {JAVA_MOBILE_TABS.map((tab) => (
                <div
                  key={tab}
                  className={`tab ${mobileTab === tab ? "selected-tab" : "false"}`}
                  onClick={() => setMobileTab(tab)}
                >
                  <p>{tab}</p>
                </div>
              ))}
            </div>
            <div className="tab-components">
              {mobileTab === "Chapters" ? (
                <div className="sc-5b69b682-0 iOJrIn">
                  <JavaChapterAccordion variant="mobile" {...accordionProps} />
                  <JavaLumiMessage variant="mobile" onAsk={askLumi} />
                </div>
              ) : null}
              {mobileTab === "Progress" ? (
                <>
                  <JavaUserCard />
                  <JavaProgressCard theme={theme} />
                  <JavaBadgesCard />
                </>
              ) : null}
              {mobileTab === "Resources" ? (
                <>
                  <JavaCheatSheetsCard />
                  <JavaNeedHelpCard />
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <JavaBuild activeIndex={buildIndex} onSelect={setBuildIndex} />
      <JavaTrusted />
      <JavaJoin />
      <Footer />

      {cutsceneOpen ? (
        <JavaCutsceneModal
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
          onStartProject={startProject}
          onClose={closeCutscene}
        />
      ) : null}
      {certOpen ? <JavaCertificateModal image={JAVA_CERT_IMAGE} onClose={closeCertificate} /> : null}
    </div>
  );
}
