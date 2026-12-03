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
            { threshold: 0.5 }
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
        <main className="h-screen w-full flex items-center overflow-hidden bg-[#151515] text-white">
            {/* left */}
            <div className="w-1/2 flex justify-end">
                {/* shared wrapper that sets one left edge */}
                <div className="w-full max-w-xl px-6 text-left">
                    <div ref={headingRef}>
                        <h1
                            className={`font-['Bebas_Neue',sans-serif] text-5xl leading-none tracking-[0.04em] text-white transition-all duration-1000 ease-out motion-reduce:transition-none ${headingInView ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
                                }`}
                        >
                            WHO WE ARE
                        </h1>
                    </div>

                    <div className="mt-10 space-y-6 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                        <p>
                            Feather River Distance Track Club is a USATF-affiliated youth running club based in Yuba City, California. Founded in 2026, we specialize in distance running through track and cross country, welcoming athletes ages 10–18 of all experience and ability levels.
                        </p>

                        <div ref={lineRef} aria-hidden="true">
                            <div
                                className={`mx-auto h-0.5 w-36 bg-blue-500 transition-all delay-200 duration-700 ease-out motion-reduce:transition-none ${lineInView ? "scale-x-100" : "scale-x-0"
                                    }`}
                            />
                        </div>

                        <p>
                            Our program operates seasonally, with training and competition throughout much of the year. Whether you are new to running or an experienced competitor, there is a place for you here.
                        </p>
                    </div>
                </div>
            </div>

            {/* right */}
            <div className="w-1/4">
                <img
                    src={photo}
                    alt="Feather River Distance Track Club runners"
                    className="h-full w-full object-cover"
                />
            </div>
        </main>
    );
}