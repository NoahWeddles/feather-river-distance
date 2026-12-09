import Header from "../components/Header";
import SiteLogo from "../components/SiteLogo";
import Footer from "../components/Footer";
import useInView from "../hooks/useInView";
import bannerPhoto from "../assets/pictures/A7402232 PNG.png";


export default function Gallery() {
    return (
        <div>
            <GalleryBanner />
            <Footer />
        </div>
    );
}
function GalleryBanner() {
    const [headingRef, headingInView] = useInView(0.1);

    return (
        /* Top banner - photo with dark overlay, fading into the page background */
        <section className="relative flex h-[55vh] min-h-90 w-full items-center justify-center overflow-hidden">
            <img
                src={bannerPhoto}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: "center 25%" }}
            />
            <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
            <div
                className="absolute  bottom-0 h-40 bg-[#151515]"
                aria-hidden="true"
            />

            {/* Top navigation and logo */}
            <Header />
            <div className="absolute left-6 top-6 z-10 sm:left-10 sm:top-8">
                <SiteLogo />
            </div>

            {/* Centered page heading */}
            <div ref={headingRef} className="relative z-10 px-6 pt-12 text-center">
                <h1
                    className={`font-['Bebas_Neue',sans-serif] text-6xl leading-none tracking-[0.04em] text-white transition-all duration-1000 ease-out motion-reduce:transition-none sm:text-7xl md:text-8xl ${headingInView ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
                        }`}
                >
                    Gallery
                </h1>
                <p
                    className={`mx-auto mt-6 max-w-2xl font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 transition-opacity delay-500 duration-1000 ease-out motion-reduce:transition-none sm:text-base md:text-lg ${headingInView ? "opacity-100" : "opacity-0"
                        }`}
                >
                    Our people ands their races
                </p>
            </div>
        </section>
    );
}