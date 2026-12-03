import { useEffect, useRef, useState } from "react";
import austinPhoto from "../assets/non hero pictures/040fe1db-5f15-4539-aefb-e13c00cc8a15.jfif";
import isabellaPhoto from "../assets/non hero pictures/9fd63f5d-59db-4f83-8b03-c5722bc7c45c.jfif";

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-['Bebas_Neue',sans-serif] text-2xl tracking-[0.04em] text-white">
        {title}
      </h4>
      <ul className="mt-3 space-y-2 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/85 sm:text-base">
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

type CoachCardProps = {
  name: string;
  photo: string;
  description: string;
  experience: string[];
  background: string[];
  training?: string[];
  philosophy?: string[];
};

function CoachCard({
  name,
  photo,
  description,
  experience,
  background,
  training,
  philosophy,
}: CoachCardProps) {
  const [cardRef, cardInView] = useInView();

  return (
    /* Coach card - horizontal layout on large screens to reduce vertical stacking */
    <article
      ref={cardRef}
      className={`grid overflow-hidden border border-white/10 bg-white/[0.03] transition-all duration-1000 ease-out motion-reduce:transition-none lg:grid-cols-[320px_minmax(0,1fr)] ${
        cardInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      {/* Coach photo */}
      <div className="min-h-[320px] bg-black/30 lg:min-h-full">
        <img
          src={photo}
          alt={`${name} portrait`}
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Coach details */}
      <div className="px-6 py-7 sm:px-8 sm:py-8">
        {/* Name and description */}
        <div className="max-w-3xl">
          <h3 className="font-['Bebas_Neue',sans-serif] text-4xl leading-none tracking-[0.04em] text-white sm:text-5xl">
            {name}
          </h3>
          <p className="mt-4 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/85 sm:text-base">
            {description}
          </p>
        </div>

        {/* Info grid - keeps details side-by-side where possible */}
        <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
          <InfoList title="Coaching Experience" items={experience} />
          <InfoList title="Running Background" items={background} />
          {training ? <InfoList title="Training and Compliance" items={training} /> : null}
        </div>

        {/* Coaching philosophy */}
        {philosophy ? (
          <div className="mt-8 border-t border-white/10 pt-8">
            <h4 className="font-['Bebas_Neue',sans-serif] text-2xl tracking-[0.04em] text-white">
              Coaching Philosophy
            </h4>
            <div className="mt-3 space-y-4 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/85 sm:text-base">
              {philosophy.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function CoachesSection() {
  const [headingRef, headingInView] = useInView(0.4);
  const [lineRef, lineInView] = useInView(0.5);

  return (
    /* Coaches section */
    <section className="w-full overflow-hidden bg-[#151515] px-6 py-20 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div ref={headingRef} className="max-w-3xl">
          <h2
            className={`font-['Bebas_Neue',sans-serif] text-5xl leading-none tracking-[0.04em] text-white transition-all duration-1000 ease-out motion-reduce:transition-none ${
              headingInView ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
            }`}
          >
            OUR COACHES
          </h2>
          <p className="mt-6 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/85 sm:text-base md:text-lg">
            Meet the people behind Feather River Distance Track Club.
          </p>

          {/* Accent line */}
          <div ref={lineRef} aria-hidden="true" className="mt-8">
            <div
              className={`h-0.5 w-36 bg-blue-500 transition-all delay-200 duration-700 ease-out motion-reduce:transition-none ${
                lineInView ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
              }`}
              style={{ transformOrigin: "left" }}
            />
          </div>
        </div>

        {/* Coach cards */}
        <div className="mt-14 space-y-8">
          <CoachCard
            name="Austin Holtz"
            photo={austinPhoto}
            description="Austin brings experience coaching youth and high school distance runners in both track and cross country. Now in his second year with Feather River Distance, he draws on his own competitive running background to help develop young athletes."
            experience={[
              "Yuba City High School — Track, 2 years",
              "Faith Christian High School — Cross Country, 1 year",
              "FastFast Track Club — Track and Cross Country, 2 years",
              "Feather River Distance — Second year",
            ]}
            background={[
              "Yuba City High School — Track and Cross Country",
              "Butte College — Track",
            ]}
            training={[
              "NFHS Concussion in Sports",
              "NFHS Sudden Cardiac Arrest",
              "NFHS Heat Illness Prevention",
              "USATF 3-Step Safe Sport Compliance",
            ]}
            philosophy={[
              "I believe coaching is about more than developing fast runners. It is about helping young athletes discover their potential, build confidence, and develop a work ethic that extends beyond running. I believe personal improvement is the greatest measure of success, while competition and the desire to win motivate athletes to push themselves further.",
              "I strive to create an environment where athletes have fun, embrace challenges, learn from setbacks, and understand the importance of consistency, patience, and dedication. Every athlete has a different starting point, and my focus is on long-term development, preparing each athlete for the next level, whatever that may be.",
              "Beyond being a coach, I strive to be a mentor and role model. My goal is to help each athlete reach their full potential while developing a genuine love for the sport, an appreciation for hard work and competition, meaningful relationships with their teammates, and a lasting sense of accomplishment.",
            ]}
          />

          <CoachCard
            name="Isabella Santillan"
            photo={isabellaPhoto}
            description="Isabella brings high school and collegiate running experience to Feather River Distance. After coaching with FastFast Track Club, she is now in her second year with Feather River Distance."
            experience={[
              "FastFast Track Club — 1 year",
              "Feather River Distance — Second year",
            ]}
            background={[
              "Williams High School — Track and Cross Country",
              "San José State University — Track and Cross Country",
            ]}
          />
        </div>
      </div>
    </section>
  );
}
