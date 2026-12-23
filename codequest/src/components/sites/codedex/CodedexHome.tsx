import { useCallback, useState } from "react";
import type { CSSProperties } from "react";
import CommunityVideo from "./CommunityVideo";
import CoursesSection from "./CoursesSection";
import FeatureRows from "./FeatureRows";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import MobileMenu from "./MobileMenu";
import Pricing from "./Pricing";
import SaleBanner from "./SaleBanner";
import SearchDrawer from "./SearchDrawer";
import StepsSection from "./StepsSection";
import Testimonials from "./Testimonials";

const CLOSED_BANNER_STYLE = { "--butter-bar-height": "0px" } as CSSProperties;

export default function CodedexHome() {
  const [bannerOpen, setBannerOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
  const closeBanner = useCallback(() => setBannerOpen(false), []);

  return (
    <div className="codedex" style={bannerOpen ? undefined : CLOSED_BANNER_STYLE}>
      <SaleBanner open={bannerOpen} onClose={closeBanner} />
      <Header onOpenSearch={openSearch} onOpenMenu={openMenu} />
      {searchOpen ? <SearchDrawer onClose={closeSearch} /> : null}
      {menuOpen ? <MobileMenu onClose={closeMenu} /> : null}
      <Hero />
      <StepsSection />
      <CoursesSection />
      <CommunityVideo />
      <FeatureRows />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}
