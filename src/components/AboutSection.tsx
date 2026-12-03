export default function AboutSection() {
    return (
        <main className="min-h-screen w-full flex items-center overflow-hidden bg-black text-white">
            {/* left */}
            <div className="w-3/4 flex justify-center">
                {/* shared wrapper that sets one left edge */}
                <div className="w-full max-w-xl px-6 text-left">
                    <h1 className="font-['Bebas_Neue',sans-serif] text-5xl leading-none tracking-[0.04em] text-white">
                        WHO WE ARE
                    </h1>

                    <div className="mt-10 space-y-6 font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                        <p>
                            Feather River Distance Track Club is a USATF-affiliated youth running club based in Yuba City, California. Founded in 2026, we specialize in distance running through track and cross country, welcoming athletes ages 10–18 of all experience and ability levels.
                        </p>
                        <p>
                            Our program operates seasonally, with training and competition throughout much of the year. Whether you are new to running or an experienced competitor, there is a place for you here.
                        </p>
                    </div>
                </div>
            </div>

            {/* right */}
            <div className="w-1/4">
            </div>
        </main>
    );
}