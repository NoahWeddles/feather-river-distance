import backgroundImage from "../assets/15ca4e44-1ec8-4d27-ab2c-3d25aaafe31f.jfif";
import logo from "../assets/download.png";
import Header from "./Header";

export default function HomeHero() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
    
        <Header />

      <div className="relative z-10 flex min-h-screen flex-col px-6 py-6 sm:px-10 sm:py-8">
        <header className="flex items-start">
          <img
            src={logo}
            alt="Feather River Distance logo"
            className="h-14 w-auto sm:h-16 md:h-20"
          />
        </header>

        <section className="flex flex-1 items-center justify-center">
          <div className="max-w-5xl text-center">
            <h1 className="font-['Bebas_Neue',sans-serif] text-6xl leading-none tracking-[0.04em] text-white sm:text-7xl md:text-8xl lg:text-9xl">
              FEATHER RIVER DISTANCE
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
              A USATF affiliated youth distance running club in Yuba City,
              California. Track and cross country for athletes ages 10–18 of
              all ability levels.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
