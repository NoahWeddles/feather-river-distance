

export default function AboutSection() {
    return (
        <main className="relative min-h-screen w-full overflow-hidden bg-black text-white">


            <div className="relative z-10 flex min-h-screen flex-col px-6 py-6 sm:px-10 sm:py-8">
                <header className="flex items-start">
                </header>

                <section className="flex flex-1 items-center justify-center">
                    <div className="max-w-4xl text-center">
                        <h1 className="font-['Bebas_Neue',sans-serif] text-5xl leading-none tracking-[0.04em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
                            FEATHER RIVER DISTANCE
                        </h1>
                        <p className="mx-auto mt-5 max-w-2xl font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                            A USATF affiliated youth distance running club in Yuba City,
                            California. Track and cross country for athletes ages 10–18 of
                            all ability levels.
                        </p>
                        <button
                            type="button"
                            className="mt-8 inline-flex rounded-none border border-white px-8 py-3 font-['Montserrat',sans-serif] text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:border-[#015A8D] hover:bg-[#015A8D]"
                        >
                            Join the Club
                        </button>
                    </div>
                </section>
            </div>
        </main>
    );
}
