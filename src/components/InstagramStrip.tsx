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
    <section className="w-full overflow-hidden bg-[#151515] pb-[19px] pt-[48px] text-white">
      <div className="flex w-full items-stretch">
        {/* Left: clickable Instagram branding panel, roughly 25% of the strip */}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Feather River Distance on Instagram"
          className="group relative flex w-[30%] shrink-0 items-center justify-center overflow-hidden ring-1 ring-inset ring-transparent transition-colors duration-300 hover:bg-white/[0.06] hover:ring-white/10 sm:w-1/4"
        >
          {/* Oversized, subtle logo centered behind the text */}
          <img
            src={instagramLogo}
            alt=""
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] max-w-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 group-hover:opacity-100 sm:h-[320px] sm:w-[320px] lg:h-[380px] lg:w-[380px] ${SUBTLE_LOGO}`}
          />

          {/* Branding copy centered directly on the logo */}
          <div className="relative z-10 flex max-w-full flex-col items-center px-3 text-center">
            <p className="font-['Montserrat',sans-serif] text-[9px] font-semibold uppercase tracking-[0.3em] text-white sm:text-[10px] lg:text-xs">
              Follow Us
            </p>
            <span className="mt-2 block max-w-full break-words font-['Bebas_Neue',sans-serif] text-[clamp(0.65rem,1.35vw,2.25rem)] font-bold uppercase leading-[0.95] tracking-[0.03em] text-white transition-opacity group-hover:opacity-80">
              @FEATHERRIVERDISTANCE
            </span>
          </div>
        </a>

        {/* Right: six square photos in one horizontal row */}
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
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[0.9]"
              />

              {/* Subtle hover overlay */}
              <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 sm:h-20 sm:w-20">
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
