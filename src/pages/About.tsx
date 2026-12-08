import type { ReactNode } from "react";
import Header from "../components/Header";
import SiteLogo from "../components/SiteLogo";
import Footer from "../components/Footer";
import useInView from "../hooks/useInView";
import bannerPhoto from "../assets/pictures/A7402232 PNG.png";

export default function About() {
    return (
        <div className="min-h-screen bg-[#151515] text-white">
            <AboutBanner />
            <main className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 sm:pb-24 lg:px-16">
                <AboutBlock title="Who We Are">
                    <div className="space-y-6">
                        <p>
                            Feather River Distance Track Club is a USATF-affiliated youth running club based in Yuba City, California. Founded in 2026, we specialize in distance running through track and cross country, welcoming athletes ages 10–18 of all experience and ability levels.
                        </p>
                        <p>
                            Our program operates seasonally, with training and competition throughout much of the year. Whether you are new to running or an experienced competitor, there is a place for you here.
                        </p>
                    </div>

                    {/* Quick facts */}
                    <dl className="mt-10 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
                        {clubFacts.map(({ label, value }) => (
                            <div key={label} className="bg-[#151515] px-4 py-6 text-center">
                                <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                                    {label}
                                </dt>
                                <dd className="mt-2 font-['Bebas_Neue',sans-serif] text-3xl leading-none tracking-[0.04em] text-white sm:text-4xl">
                                    {value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </AboutBlock>

                <AboutBlock title="Our Mission">
                    <blockquote>
                        <p className="font-['Bebas_Neue',sans-serif] text-3xl leading-tight tracking-[0.03em] text-white sm:text-4xl">
                            To inspire young athletes to accomplish things they never thought possible.
                        </p>
                        <p className="mt-5">
                            We strive to build confidence, teach athletes to set meaningful goals and work hard to achieve them, and foster lasting relationships through a supportive team environment.
                        </p>
                    </blockquote>
                </AboutBlock>

                <AboutBlock title="Practice Locations">
                    <p>
                        Our practice locations vary depending on the type of workout, time of year, and training objectives. We take advantage of a variety of tracks, trails, and running paths throughout the Yuba-Sutter area.
                    </p>
                    <div className="mt-10">
                        <InfoList title="Common Practice Locations" items={practiceLocations} />
                    </div>
                    <p className="mt-6 text-sm italic text-white/60">
                        Additional locations may be used throughout the season.
                    </p>
                </AboutBlock>
            </main>
            <Footer />
        </div>
    );
}

function AboutBanner() {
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
                    ABOUT
                </h1>
                <div
                    className={`mx-auto mt-5 h-0.5 w-48 bg-blue-500 transition-all delay-300 duration-700 ease-out motion-reduce:transition-none ${headingInView ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                        }`}
                    aria-hidden="true"
                />
                <p
                    className={`mx-auto mt-6 max-w-2xl font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 transition-opacity delay-500 duration-1000 ease-out motion-reduce:transition-none sm:text-base md:text-lg ${headingInView ? "opacity-100" : "opacity-0"
                        }`}
                >
                    Founded in 2026 in Yuba City, California. Youth distance running for athletes ages 10–18.
                </p>
            </div>
        </section>
    );
}

const clubFacts = [
    { label: "Founded", value: "2026" },
    { label: "Based In", value: "Yuba City" },
    { label: "Ages", value: "10–18" },
    { label: "Affiliation", value: "USATF" },
];

const practiceLocations = [
    "Gray Avenue Track",
    "Yuba City High School Track",
    "Yuba City Bike Path",
    "Feather River Parkway",
    "Shanghai Bend Levee",
];

function AboutBlock({ title, children }: { title: string; children: ReactNode }) {
    const [ref, inView] = useInView<HTMLElement>(0.15);

    return (
        /* One about topic - heading on the left, content on the right on large screens */
        <section
            ref={ref}
            className={`grid gap-8 border-t border-white/10 py-16 transition-all duration-1000 ease-out first:border-t-0 motion-reduce:transition-none sm:py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 ${inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
        >
            <div>
                <h2 className="font-['Bebas_Neue',sans-serif] text-5xl leading-none tracking-[0.04em] text-white sm:text-6xl">
                    {title}
                </h2>
                <div className="mt-5 h-0.5 w-16 bg-blue-500" aria-hidden="true" />
            </div>

            <div className="font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                {children}
            </div>
        </section>
    );
}


function InfoList({ title, items }: { title: string; items: string[] }) {
    return (
        <div>
            <h3 className="font-['Montserrat',sans-serif] text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                {title}
            </h3>
            <ul className="mt-4 space-y-2 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/85 sm:text-base">
                {items.map((item) => (
                    <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-blue-500" aria-hidden="true" />
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
