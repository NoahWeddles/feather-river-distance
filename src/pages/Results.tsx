import Header from "../components/Header";
import SiteLogo from "../components/SiteLogo";
import Footer from "../components/Footer";
import SectionDivider from "../components/SectionDivider";
import useInView from "../hooks/useInView";
import bannerPhoto from "../assets/pictures/A7402232 PNG.png";

const resultLinks = [
  {
    sport: "Cross Country",
    href: "https://www.athletic.net/team/99671/cross-country/2026",
    description: "Meet results and team performances from the cross country season.",
  },
  {
    sport: "Track & Field Outdoor",
    href: "https://www.athletic.net/team/99671/track-and-field-outdoor/2027",
    description: "Meet results and team performances from the outdoor track and field season.",
  },
];

export default function Results() {
  return (
    <div className="min-h-screen bg-[#151515] text-white">
      <ResultsBanner />

      {/* Results links - shared container width/padding for consistent alignment */}
      <main className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 sm:pb-24 lg:px-16">
        <section className="border-t border-white/10 py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <div>
              <h2 className="font-['Bebas_Neue',sans-serif] text-5xl leading-none tracking-[0.04em] text-white sm:text-6xl">
                Season Results
              </h2>
              <div className="mt-5 h-0.5 w-16 bg-blue-500" aria-hidden="true" />
            </div>

            <div className="font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
              <p>
                Follow Feather River Distance through every season. View official meet results,
                performances, and team progress on Athletic.net.
              </p>

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {resultLinks.map((link) => (
                  <ResultCard key={link.href} {...link} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SectionDivider />
      <Footer />
    </div>
  );
}

function ResultsBanner() {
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
      <div className="absolute bottom-0 h-40 bg-[#151515]" aria-hidden="true" />

      {/* Top navigation and logo */}
      <Header />
      <div className="absolute left-6 top-6 z-10 sm:left-10 sm:top-8">
        <SiteLogo />
      </div>

      {/* Centered page heading */}
      <div ref={headingRef} className="relative z-10 px-6 pt-12 text-center">
        <h1
          className={`font-['Bebas_Neue',sans-serif] text-6xl leading-none tracking-[0.04em] text-white transition-all duration-1000 ease-out motion-reduce:transition-none sm:text-7xl md:text-8xl ${
            headingInView ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
        >
          RESULTS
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
          View meet results and season performances on Athletic.net.
        </p>
      </div>
    </section>
  );
}

function ResultCard({
  sport,
  href,
  description,
}: {
  sport: string;
  href: string;
  description: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-56 flex-col justify-between border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:!border-[#015A8D] hover:!bg-[#015A8D] sm:p-8"
    >
      <div>
        <h3 className="font-['Bebas_Neue',sans-serif] text-4xl leading-none tracking-[0.04em] text-white sm:text-5xl">
          {sport}
        </h3>
        <p className="mt-4 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/75 transition-colors duration-300 group-hover:text-white sm:text-base">
          {description}
        </p>
      </div>

      <span className="mt-8 inline-flex items-center gap-3 font-['Montserrat',sans-serif] text-xs font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 group-hover:text-white">
        View on Athletic.net
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        >
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </span>
    </a>
  );
}
