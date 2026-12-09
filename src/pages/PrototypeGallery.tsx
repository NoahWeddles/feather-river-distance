import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiMaximize2, FiX } from "react-icons/fi";
import Header from "../components/Header";
import SiteLogo from "../components/SiteLogo";
import Footer from "../components/Footer";
import useInView from "../hooks/useInView";
import bannerPhoto from "../assets/pictures/A7404723 PNG.png";

/* Every team photo in the assets folders (coach portraits are .jfif, so they're left out) */
const imageModules = import.meta.glob(
  ["../assets/pictures/*.{png,jpg,jpeg,webp}", "../assets/non hero pictures/**/*.{png,jpg,jpeg,webp}"],
  { eager: true, import: "default" },
) as Record<string, string>;

const photos = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

/*
 * Lightbox motion based on Codrops "Effect Ideas for Image Grids", demo 1:
 * the clicked thumbnail flies to the center and scales up while a dark circle
 * grows out of it to cover the page. Closing reverses the move.
 */
const OPEN_MS = 600;
const OPEN_EASE = "cubic-bezier(0.5, 1, 0.2, 1)";
const CIRCLE_MS = 400;
const CLOSE_MS = 300;
const CLOSE_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const BACKDROP = "#0c0c0c";

export default function PrototypeGallery() {
  const [open, setOpen] = useState<{ index: number; thumb: HTMLImageElement } | null>(null);
  const openIndex = open?.index ?? null;
  const [gridRef, gridInView] = useInView(0.05);

  return (
    <div className="min-h-screen bg-[#151515] text-white">
      <GalleryBanner />

      {/* Masonry grid - CSS columns keep each photo at its natural aspect ratio */}
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-12 sm:px-10 sm:pb-28 lg:px-16">
        <div ref={gridRef} className="columns-1 gap-2 sm:columns-2 lg:columns-3">
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={(e) => {
                const thumb = e.currentTarget.querySelector("img");
                if (thumb) setOpen({ index: i, thumb });
              }}
              aria-label={`Open photo ${i + 1} of ${photos.length}`}
              className={`group relative mb-2 block w-full cursor-zoom-in break-inside-avoid overflow-hidden bg-black/30 transition-all duration-700 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 motion-reduce:transition-none ${
                gridInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: gridInView ? `${Math.min(i, 12) * 60}ms` : "0ms" }}
            >
              <img
                src={src}
                alt={`Feather River Distance photo ${i + 1}`}
                loading="lazy"
                className={`block h-auto w-full ${openIndex === i ? "opacity-0" : "opacity-100"}`}
              />

              {/* Hover overlay */}
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-14 w-14 scale-75 items-center justify-center rounded-full border border-white/70 text-white transition-transform duration-300 ease-out group-hover:scale-100">
                  <FiMaximize2 className="h-5 w-5" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <Footer />

      {open ? (
        <Lightbox
          key={open.index}
          thumb={open.thumb}
          src={photos[open.index]}
          index={open.index}
          total={photos.length}
          onClosed={() => setOpen(null)}
        />
      ) : null}
    </div>
  );
}

function GalleryBanner() {
  const [headingRef, headingInView] = useInView(0.1);

  return (
    /* Top banner - photo with dark overlay, matching the Coaches page */
    <section className="relative flex h-[55vh] min-h-90 w-full items-center justify-center overflow-hidden">
      <img
        src={bannerPhoto}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "center 35%" }}
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />

      <Header />
      <div className="absolute left-6 top-6 z-10 sm:left-10 sm:top-8">
        <SiteLogo />
      </div>

      <div ref={headingRef} className="relative z-10 px-6 pt-12 text-center">
        <h1
          className={`font-['Bebas_Neue',sans-serif] text-6xl leading-none tracking-[0.04em] text-white transition-all duration-1000 ease-out motion-reduce:transition-none sm:text-7xl md:text-8xl ${
            headingInView ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
        >
          GALLERY
        </h1>
        <div
          className={`mx-auto mt-5 h-0.5 w-48 bg-blue-500 transition-all delay-300 duration-700 ease-out motion-reduce:transition-none ${
            headingInView ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          }`}
          aria-hidden="true"
        />
        <p
          className={`mx-auto mt-6 max-w-2xl font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 transition-opacity delay-500 duration-1000 ease-out motion-reduce:transition-none sm:text-base md:text-lg ${
            headingInView ? "opacity-100" : "opacity-0"
          }`}
        >
          Races, workouts, and team moments from the Feather River Distance season.
        </p>
      </div>
    </section>
  );
}

type Box = { left: number; top: number; width: number; height: number };

/* Largest box with the photo's aspect ratio that fits the viewport (never upscaled past natural size) */
function fitToViewport(naturalW: number, naturalH: number): Box {
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const margin = vw < 640 ? 16 : 72;
  const scale = Math.min((vw - margin * 2) / naturalW, (vh - margin * 2) / naturalH, 1);
  const width = naturalW * scale;
  const height = naturalH * scale;
  return { left: (vw - width) / 2, top: (vh - height) / 2, width, height };
}

/* Transform that makes an element laid out at `to` appear exactly at `from` */
function flip(from: Box, to: Box) {
  const dx = from.left - to.left;
  const dy = from.top - to.top;
  return `translate(${dx}px, ${dy}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}

function Lightbox({
  thumb,
  src,
  index,
  total,
  onClosed,
}: {
  thumb: HTMLImageElement;
  src: string;
  index: number;
  total: number;
  onClosed: () => void;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const [ready, setReady] = useState(false);

  const [target] = useState(() => {
    const rect = thumb.getBoundingClientRect();
    return fitToViewport(thumb.naturalWidth || rect.width, thumb.naturalHeight || rect.height);
  });

  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Open: thumbnail -> center, circle grows from the thumbnail */
  useLayoutEffect(() => {
    const img = imgRef.current!;
    const circle = circleRef.current!;
    const from = thumb.getBoundingClientRect();
    const still = reduceMotion();

    circle.style.left = `${from.left + from.width / 2}px`;
    circle.style.top = `${from.top + from.height / 2}px`;

    const grow = circle.animate(
      [{ transform: "translate(-50%, -50%) scale(0)" }, { transform: "translate(-50%, -50%) scale(1)" }],
      { duration: still ? 0 : CIRCLE_MS, easing: "ease-out", fill: "forwards" },
    );
    const move = img.animate([{ transform: flip(from, target) }, { transform: "none" }], {
      duration: still ? 0 : OPEN_MS,
      easing: OPEN_EASE,
      fill: "forwards",
    });
    move.finished.then(() => setReady(true)).catch(() => {});

    return () => {
      grow.cancel();
      move.cancel();
    };
  }, [thumb, target]);

  /* Close: image flies back to wherever the thumbnail is now, circle fades out */
  const close = useCallback(async () => {
    if (closing.current || !ready) return;
    closing.current = true;
    setReady(false);

    const img = imgRef.current!;
    const circle = circleRef.current!;
    const to = thumb.getBoundingClientRect();
    const duration = reduceMotion() ? 0 : CLOSE_MS;

    circle.animate([{ opacity: 1 }, { opacity: 0 }], { duration, fill: "forwards" });
    try {
      await img.animate([{ transform: "none" }, { transform: flip(to, target) }], {
        duration,
        easing: CLOSE_EASE,
        fill: "forwards",
      }).finished;
    } catch {
      /* animation cancelled on unmount */
    }
    onClosed();
  }, [ready, thumb, target, onClosed]);

  /* Esc to close, lock page scroll while open, focus the close button once it's shown */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    const html = document.documentElement;
    const scrollbar = window.innerWidth - html.clientWidth;
    const prev = { overflow: html.style.overflow, paddingRight: html.style.paddingRight };
    html.style.overflow = "hidden";
    html.style.paddingRight = `${scrollbar}px`;
    return () => {
      html.style.overflow = prev.overflow;
      html.style.paddingRight = prev.paddingRight;
    };
  }, []);

  useEffect(() => {
    if (ready) closeRef.current?.focus();
  }, [ready]);

  const diameter = 2 * Math.hypot(window.innerWidth, window.innerHeight);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${total}`}
      className="fixed inset-0 z-[300] cursor-zoom-out overflow-hidden"
      onClick={close}
    >
      {/* Growing circle backdrop */}
      <div
        ref={circleRef}
        aria-hidden="true"
        className="absolute rounded-full"
        style={{ width: diameter, height: diameter, background: BACKDROP, transform: "translate(-50%, -50%) scale(0)" }}
      />

      {/* The photo itself, laid out at its final size and FLIP-animated from the thumbnail */}
      <img
        ref={imgRef}
        src={src}
        alt={`Feather River Distance photo ${index + 1}`}
        className="absolute max-w-none origin-top-left shadow-2xl will-change-transform"
        style={{ left: target.left, top: target.top, width: target.width, height: target.height }}
      />

      {/* Close button */}
      <button
        ref={closeRef}
        type="button"
        aria-label="Close photo"
        onClick={(e) => {
          e.stopPropagation();
          close();
        }}
        className={`absolute right-4 top-4 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-blue-500 sm:right-6 sm:top-6 ${
          ready ? "scale-100 opacity-100" : "pointer-events-none scale-60 opacity-0"
        }`}
      >
        <FiX className="h-6 w-6" />
      </button>

      {/* Caption slides up after the photo lands */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden pb-4 sm:pb-6">
        <p
          className={`text-center font-['Montserrat',sans-serif] text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition-all duration-300 ${
            ready ? "translate-y-0 opacity-100 delay-200" : "translate-y-full opacity-0"
          }`}
        >
          Feather River Distance <span className="mx-2 text-blue-500">/</span>
          {String(index + 1).padStart(2, "0")} — {String(total).padStart(2, "0")}
        </p>
      </div>
    </div>,
    document.body,
  );
}
