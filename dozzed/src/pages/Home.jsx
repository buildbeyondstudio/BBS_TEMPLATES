import AboutSection from "../components/AboutSection";
import FeatureStrip from "../components/FeatureStrip";
import HeroSection from "../components/HeroSection";
import FounderSection from "../components/FounderSection";
import InstagramSection from "../components/InstagramSection";
import ContactSection from "../components/ContactSection";
import MapSection from "../components/MapSection";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const element = document.getElementById(location.hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <FounderSection />
      <FeatureStrip />
      <InstagramSection />
      <ContactSection />
      <MapSection />
    </div>
  );
}
