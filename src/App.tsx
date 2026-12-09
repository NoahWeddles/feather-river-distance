import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Coaches from "./pages/Coaches";
import About from "./pages/About";
import Results from "./pages/Results";
import Schedule from "./pages/Schedule";
import PrototypeGallery from "./pages/PrototypeGallery";
import PrototypeSheets from "./pages/PrototypeSheets";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/coaches" element={<Coaches />} />
            <Route path="/results" element={<Results />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/prototype_gallery" element={<PrototypeGallery />} />
            <Route path="/prototype_schedule" element={<Schedule />} />
            <Route path="/prototype_sheets" element={<PrototypeSheets />} />
        </Routes>
    );
}
