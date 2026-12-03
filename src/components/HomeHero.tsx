import { useEffect, useState } from "react";
import Header from "./Header";
import SiteLogo from "./SiteLogo";

type HeroImage = {
  src: string;
  name: string;
  position: string;
  scale: number;
};

const imageModules = import.meta.glob("../assets/pictures/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

// Per-image framing tweaks: adjust position ("x% y%") and scale (1 = normal) as needed.
const imageSettings: Record<string, Partial<Pick<HeroImage, "position" | "scale">>> = {
  "A7402232 PNG.png": { position: "center 20%", scale: 1 },
  "A7404723 PNG.png": { position: "center 20%", scale: 1 },
  "A7405133 PNG.png": { position: "center 20%", scale: 1 },
  "A7405517 PNG.png": { position: "center 20%", scale: 1 },
};

const images: HeroImage[] = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => {
    const name = path.split("/").pop() ?? path;
    const settings = imageSettings[name] ?? {};
    return {
      src,
      name,
      position: settings.position ?? "center center",
      scale: settings.scale ?? 1,
    };
  });

const SLIDE_DURATION = 8000;

export default function HomeHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Pause auto-scroll when the user scrolls down the page.
  useEffect(() => {
    const onScroll = () => setPaused(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Advance to the next slide on a timer unless paused.
  useEffect(() => {
    if (paused || images.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, SLIDE_DURATION);
    return () => window.clearInterval(timer);
  }, [index, paused]);

  const prev = () => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  };

  const next = () => {
    setIndex((i) => (i + 1) % images.length);
  };

  return (
    /* Page wrapper - dark background behind hero and scroll spacer */
    <div className="bg-black">
      {/* Hero section - full-screen image carousel with overlay content */}
      <main className="relative min-h-screen w-full overflow-hidden text-white">
        {/* Background carousel images */}
        {images.map((image, i) => (
          <img
            key={image.src}
            src={image.src}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            style={{
              objectPosition: image.position,
              transform: `scale(${image.scale})`,
            }}
          />
        ))}

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/45" aria-hidden="true" />

        {/* Top navigation/header */}
        <Header />

        {/* Foreground content layer */}
        <div className="relative z-10 flex min-h-screen flex-col px-6 py-6 sm:px-10 sm:py-8">
          {/* Logo area */}
          <header className="flex items-start">
            <SiteLogo />
          </header>

          {/* Centered hero copy and CTA */}
          <section className="flex flex-1 items-center justify-center">
            <div className="max-w-4xl pb-24 text-center">
              {/* Primary heading */}
              <h1 className="font-['Bebas_Neue',sans-serif] text-5xl leading-none tracking-[0.04em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
                FEATHER RIVER DISTANCE
              </h1>

              {/* Secondary description */}
              <p className="mx-auto mt-5 max-w-2xl font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                A USATF affiliated youth distance running club in Yuba City,
                California. Track and cross country for athletes ages 10–18 of
                all ability levels.
              </p>

              {/* Call-to-action button */}
              <button
                type="button"
                className="mt-8 inline-flex rounded-none border border-white px-8 py-3 font-['Montserrat',sans-serif] text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:border-[#015A8D] hover:bg-[#015A8D]"
              >
                Join the Club
              </button>
            </div>
          </section>
        </div>

        {/* Carousel controls: prev/next buttons with progress bar between them */}
        <div className="absolute inset-x-0 bottom-6 z-20 px-6 sm:bottom-8 sm:px-10">
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Previous slide button */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none border border-white/80 bg-black/20 text-white transition-colors duration-200 hover:bg-white hover:text-black"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* Slide progress bar */}
            <div className="h-1 flex-1 bg-white/20">
              <div
                key={`${index}-${paused ? "paused" : "playing"}`}
                className="h-full origin-left bg-white"
                style={{
                  animation: `hero-progress ${SLIDE_DURATION}ms linear forwards`,
                  animationPlayState: paused ? "paused" : "running",
                }}
              />
            </div>

            {/* Next slide button */}
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none border border-white/80 bg-black/20 text-white transition-colors duration-200 hover:bg-white hover:text-black"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </main>

      {/* Scroll spacer - gives page room to scroll so hero auto-scroll can pause */}
      <div className="h-[40vh] bg-black" aria-hidden="true" />
    </div>
  );
}
