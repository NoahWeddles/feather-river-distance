import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Coaches from "./pages/Coaches";
import About from "./pages/About";
import Results from "./pages/Results";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/coaches" element={<Coaches />} />
      <Route path="/results" element={<Results />} />
      <Route path="/gallery" element={<Gallery />} />
    </Routes>
  );
}
