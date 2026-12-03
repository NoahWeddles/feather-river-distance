import HomeHero from "./components/HomeHero";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import CoachesSection from "./components/CoachesSection";

export default function App() {
  return (
    <div>
      <HomeHero />
      <AboutSection />
      <CoachesSection />
      <HomeHero />  
      <AboutSection />
      <Footer />
    </div>
  );
}

