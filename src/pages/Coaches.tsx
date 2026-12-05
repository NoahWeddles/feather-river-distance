import Header from "../components/Header";
import SiteLogo from "../components/SiteLogo";
import Footer from "../components/Footer";
import useInView from "../hooks/useInView";
import bannerPhoto from "../assets/pictures/A7402232 PNG.png";
import austinPhoto from "../assets/non hero pictures/040fe1db-5f15-4539-aefb-e13c00cc8a15.jfif";
import isabellaPhoto from "../assets/non hero pictures/9fd63f5d-59db-4f83-8b03-c5722bc7c45c.jfif";

type Coach = {
  name: string;
  photo: string;
  description: string;
  experience: string[];
  background: string[];
  training?: string[];
  philosophy?: string[];
};

const coaches: Coach[] = [
  {
    name: "Austin Holtz",
    photo: austinPhoto,
    description:
      "Austin brings experience coaching youth and high school distance runners in both track and cross country. Now in his second year with Feather River Distance, he draws on his own competitive running background to help develop young athletes.",
    experience: [
      "Yuba City High School — Track, 2 years",
      "Faith Christian High School — Cross Country, 1 year",
      "FastFast Track Club — Track and Cross Country, 2 years",
      "Feather River Distance — Second year",
    ],
    background: [
      "Yuba City High School — Track and Cross Country",
      "Butte College — Track",
    ],
    training: [
      "NFHS Concussion in Sports",
      "NFHS Sudden Cardiac Arrest",
      "NFHS Heat Illness Prevention",
      "USATF 3-Step Safe Sport Compliance",
    ],
    philosophy: [
      "I believe coaching is about more than developing fast runners. It is about helping young athletes discover their potential, build confidence, and develop a work ethic that extends beyond running. I believe personal improvement is the greatest measure of success, while competition and the desire to win motivate athletes to push themselves further.",
      "I strive to create an environment where athletes have fun, embrace challenges, learn from setbacks, and understand the importance of consistency, patience, and dedication. Every athlete has a different starting point, and my focus is on long-term development, preparing each athlete for the next level, whatever that may be.",
      "Beyond being a coach, I strive to be a mentor and role model. My goal is to help each athlete reach their full potential while developing a genuine love for the sport, an appreciation for hard work and competition, meaningful relationships with their teammates, and a lasting sense of accomplishment.",
    ],
  },
  {
    name: "Isabella Santillan",
    photo: isabellaPhoto,
    description:
      "Isabella brings high school and collegiate running experience to Feather River Distance. After coaching with FastFast Track Club, she is now in her second year with Feather River Distance.",
    experience: ["FastFast Track Club — 1 year", "Feather River Distance — Second year"],
    background: [
      "Williams High School — Track and Cross Country",
      "San José State University — Track and Cross Country",
    ],
  },
];

export default function Coaches() {
  return (
    <div className="min-h-screen bg-[#151515] text-white">
      <CoachesBanner />

      {/* Coach profiles - shared container width/padding for consistent alignment */}
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-12 sm:px-10 sm:pb-28 lg:px-16">
        {coaches.map((coach, i) => (
          <CoachProfile key={coach.name} coach={coach} reverse={i % 2 === 1} />
        ))}
      </section>

      <Footer />
    </div>
  );
}

function CoachesBanner() {
  const [headingRef, headingInView] = useInView(0.1);

  return (
    /* Top banner - photo with dark overlay, fading into the page background */
    <section className="relative flex h-[55vh] min-h-[360px] w-full items-center justify-center overflow-hidden">
      <img
        src={bannerPhoto}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "center 60%" }}
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-[#151515]"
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
          className={`font-['Bebas_Neue',sans-serif] text-6xl leading-none tracking-[0.04em] text-white transition-all duration-1000 ease-out motion-reduce:transition-none sm:text-7xl md:text-8xl ${
            headingInView ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
        >
          COACHES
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
          Experienced, athlete-focused coaches committed to long-term development, confidence, and a
          love for distance running.
        </p>
      </div>
    </section>
  );
}

function CoachProfile({ coach, reverse }: { coach: Coach; reverse: boolean }) {
  const [ref, inView] = useInView<HTMLElement>(0.15);
  const { name, photo, description, experience, background, training, philosophy } = coach;

  return (
    /* One coach - photo beside details, sides alternate on large screens */
    <article
      ref={ref}
      className={`grid gap-10 border-t border-white/10 py-16 transition-all duration-1000 ease-out first:border-t-0 motion-reduce:transition-none sm:py-20 lg:gap-16 ${
        reverse ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      } ${inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
    >
      {/* Portrait - stays in view while the longer text column scrolls */}
      <div className={`self-start lg:sticky lg:top-28 ${reverse ? "lg:order-2" : ""}`}>
        <div className="overflow-hidden border border-white/10 bg-black/20">
          <img
            src={photo}
            alt={`${name} portrait`}
            className="aspect-[4/5] w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Details */}
      <div>
        <h2 className="font-['Bebas_Neue',sans-serif] text-5xl leading-none tracking-[0.04em] text-white sm:text-6xl">
          {name}
        </h2>
        <div className="mt-5 h-0.5 w-16 bg-blue-500" aria-hidden="true" />
        <p className="mt-6 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
          {description}
        </p>

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          <InfoList title="Coaching Experience" items={experience} />
          <InfoList title="Running Background" items={background} />
          {training ? <InfoList title="Training & Compliance" items={training} /> : null}
        </div>

        {philosophy ? (
          <div className="mt-12 border-t border-white/10 pt-10">
            <h3 className="font-['Bebas_Neue',sans-serif] text-3xl tracking-[0.04em] text-white">
              Coaching Philosophy
            </h3>
            <blockquote className="mt-5 space-y-4 border-l-2 border-blue-500 pl-6 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/80 sm:text-base">
              {philosophy.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </blockquote>
          </div>
        ) : null}
      </div>
    </article>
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
