import HomeHero from "../components/HomeHero";
import AboutSection from "../components/AboutSection";
import SectionDivider from "../components/SectionDivider";
import CoachesSection from "../components/CoachesSection";
import InstagramStrip from "../components/InstagramStrip";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <HomeHero />
      <AboutSection />
      <SectionDivider />
      <CoachesSection />
      <InstagramStrip />
      <Footer />
    </div>
  );
}
