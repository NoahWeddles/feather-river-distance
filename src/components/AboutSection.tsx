import { useEffect, useRef, useState } from "react";
import photo from "../assets/non hero pictures/A7404977 PNG.png";

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // only animate once
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, inView] as const;
}

export default function AboutSection() {
  const [headingRef, headingInView] = useInView();
  const [lineRef, lineInView] = useInView();

  return (
    /* About section - shared container width/padding for consistent alignment */
      <main id="about" className="w-full overflow-hidden bg-[#151515] text-white">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-16">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
          {/* Left: section copy */}
          <div className="max-w-2xl">
            <div ref={headingRef}>
              <h1
                className={`font-['Bebas_Neue',sans-serif] text-6xl leading-none tracking-[0.04em] text-white transition-all duration-1000 ease-out motion-reduce:transition-none ${
                  headingInView ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
                }`}
              >
                WHO WE ARE
              </h1>
            </div>

            <div className="mt-10 space-y-6 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
              <p>
                Feather River Distance Track Club is a USATF-affiliated youth running club based in Yuba City, California. Founded in 2026, we specialize in distance running through track and cross country, welcoming athletes ages 10–18 of all experience and ability levels.
              </p>

              {/* Section accent line */}
              <div ref={lineRef} aria-hidden="true">
                <div
                  className={`mx-auto h-0.5 w-48 bg-blue-500 transition-all delay-200 duration-700 ease-out motion-reduce:transition-none ${
                    lineInView ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </div>

              <p>
                Our program operates seasonally, with training and competition throughout much of the year. Whether you are new to running or an experienced competitor, there is a place for you here.
              </p>
            </div>
          </div>

          {/* Right: section image - constrained height so it doesn't dominate the section */}
          <div className="overflow-hidden border border-white/10 bg-black/20">
            <img
              src={photo}
              alt="Feather River Distance Track Club runners"
              className="aspect-[7/5] w-full object-cover object-center sm:aspect-auto sm:h-[420px] lg:h-[480px]"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
