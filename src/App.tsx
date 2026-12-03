import HomeHero from "./components/HomeHero";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import SectionDivider from "./components/SectionDivider";

export default function App() {
  return (
    <div>
        <HomeHero />  
        <AboutSection />
        <SectionDivider />
        <Footer />
    </div>
  );
}

