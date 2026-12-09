import instagramLogo from "../assets/non hero pictures/instagram-icon.svg";

const imageModules = import.meta.glob(
  "../assets/non hero pictures/insta photos/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  },
) as Record<string, string>;

const instagramImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

const INSTAGRAM_URL = "https://www.instagram.com/featherriverdistance/";

// Very dark gray logo, only slightly lighter than the section background.
const SUBTLE_LOGO = "brightness-0 invert-[0.12]";

export default function InstagramStrip() {
  return (
    /* Full-width Instagram gallery strip */
    <section className="w-full overflow-hidden bg-[#151515] pb-5 pt-12 text-white">
      <div className="flex w-full flex-col gap-[6px] lg:flex-row lg:items-stretch">
        {/* Instagram branding card: stacks above the photos on small screens,
            sits beside them (matching their height) on large screens */}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Feather River Distance on Instagram"
          className="group flex shrink-0 items-center justify-between gap-4 border border-white/10 bg-white/[0.03] px-5 py-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06] sm:px-8 lg:w-[22%] lg:flex-col lg:justify-center lg:gap-0 lg:px-4 lg:py-0 lg:text-center"
        >
          <div className="flex min-w-0 items-center gap-4 lg:flex-col lg:gap-0">
            {/* Icon badge */}
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] transition-colors duration-300 group-hover:border-blue-500/60 lg:mb-4 lg:h-12 lg:w-12">
              <img
                src={instagramLogo}
                alt=""
                aria-hidden="true"
                className="h-6 w-6 brightness-0 invert lg:h-[26px] lg:w-[26px]"
              />
            </span>

            <div className="flex min-w-0 flex-col lg:items-center">
              <span className="mt-1 block truncate font-['Bebas_Neue',sans-serif] text-2xl uppercase leading-none tracking-[0.04em] text-white lg:mt-2 lg:text-[clamp(1.1rem,1.6vw,2rem)]">
                @featherriverdistance
              </span>
            </div>
          </div>

          <span className="shrink-0 font-['Montserrat',sans-serif] text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 group-hover:text-white lg:mt-4 lg:text-[11px]">
            <span className="hidden sm:inline">View on Instagram</span>
            <span className="inline-block text-base sm:ml-1.5 sm:text-[inherit] transition-transform duration-300 group-hover:translate-x-0.5">
              &rarr;
            </span>
          </span>
        </a>

        {/* Six square photos: horizontal scroll on small screens, even grid on large */}
        <div className="flex min-w-0 flex-1 items-center gap-[6px] overflow-x-auto lg:grid lg:grid-cols-6 lg:overflow-visible">
          {instagramImages.map((src) => (
            <a
              key={src}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Feather River Distance on Instagram"
              className="group relative aspect-square w-[180px] shrink-0 overflow-hidden bg-black/30 sm:w-[220px] lg:w-full lg:shrink"
            >
              {/* Instagram photo */}
              <img
                src={src}
                alt="Feather River Distance on Instagram"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[0.99]"
              />

              {/* Subtle hover overlay */}
              <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/80 sm:h-20 sm:w-20">
                  <img
                    src={instagramLogo}
                    alt=""
                    className={`h-8 w-8 sm:h-10 sm:w-10 ${SUBTLE_LOGO}`}
                  />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
