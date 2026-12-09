import { useState } from "react";
import Header from "../components/Header";
import SiteLogo from "../components/SiteLogo";
import Footer from "../components/Footer";
import useInView from "../hooks/useInView";
import bannerPhoto from "../assets/pictures/A7402232 PNG.png";


export default function Schedule() {
    /* Lives here so both the header (in the banner) and the calendar panel can use it */
    const [panelOpen, setPanelOpen] = useState(false);

    return (
        <div>
            <ScheduleBanner headerHidden={panelOpen} />
            <Calendar panelOpen={panelOpen} setPanelOpen={setPanelOpen} />
            <Footer />
        </div>
    );
}
function ScheduleBanner({ headerHidden }: { headerHidden: boolean }) {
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
            <Header forceHidden={headerHidden} />
            <div className="absolute left-6 top-6 z-10 sm:left-10 sm:top-8">
                <SiteLogo />
            </div>

            {/* Centered page heading */}
            <div ref={headingRef} className="relative z-10 px-6 pt-12 text-center">
                <h1
                    className={`font-['Bebas_Neue',sans-serif] text-6xl leading-none tracking-[0.04em] text-white transition-all duration-1000 ease-out motion-reduce:transition-none sm:text-7xl md:text-8xl ${headingInView ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
                        }`}
                >
                    Schedule
                </h1>
                <p
                    className={`mx-auto mt-6 max-w-2xl font-['Montserrat',sans-serif] text-sm leading-relaxed text-white/90 transition-opacity delay-500 duration-1000 ease-out motion-reduce:transition-none sm:text-base md:text-lg ${headingInView ? "opacity-100" : "opacity-0"
                        }`}
                >
                    See the workout schedule
                </p>
            </div>
        </section>
    );
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

function Calendar({ panelOpen, setPanelOpen }: { panelOpen: boolean; setPanelOpen: (open: boolean) => void }) {
    const [today] = useState(() => new Date());
    const year = today.getFullYear();
    const month = today.getMonth();
    const [selectedDay, setSelectedDay] = useState<number | null>(null);

    /* Blank cells before the 1st so it lands under the right weekday */
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (number | null)[] = [
        ...Array<null>(firstWeekday).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    /* Pad the end so the last row is a full week */
    while (cells.length % 7 !== 0) cells.push(null);

    return (
        <section className="grid grid-cols-3 bg-[#151515] px-6 py-12 sm:px-10 lg:px-16">
            <div className="col-span-1 font-['Bebas_Neue',sans-serif] text-white text-5xl text-right pr-5 mr-5 border-r-2 border-white/50">
                {MONTHS[month-1]}
            </div>
            <div className="mx-auto max-w-5xl w-full">
                {/* Weekday labels - one per column */}
                <div className="grid grid-cols-7 gap-2">
                    {WEEKDAYS.map((day) => (
                        <div
                            key={day}
                            className="text-center font-['Montserrat',sans-serif] text-xs font-semibold uppercase tracking-[0.2em] text-white/50"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Day buttons - 7 columns, one row per week */}
                <div className="mt-3 grid grid-cols-7 gap-2">
                    {cells.map((day, i) =>
                        day === null ? <div key={`blank-${i}`} /> : (
                            <CalendarButton
                                key={day}
                                day={day}
                                onClick={() => {
                                    setSelectedDay(day);
                                    setPanelOpen(true);
                                }}
                            />
                        ),
                    )}
                </div>
            </div>

            {/* Day panel - slides in from the right */}
            <div
                className={`fixed right-0 top-0 z-300 h-full w-80 bg-[#1f1f1f] p-6 text-white transition-transform duration-300 ease-out ${panelOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                <button type="button" onClick={() => setPanelOpen(false)} className="text-sm text-white/60 hover:text-white">
                    Close
                </button>
                <p className="mt-6 font-['Montserrat',sans-serif]">
                    {selectedDay !== null ? `${month + 1}/${selectedDay}/${year}` : ""}
                </p>
            </div>
        </section>
    );
}

function CalendarButton({ day, onClick }: { day: number; onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="aspect-square  w-full border font-['Montserrat',sans-serif] transition-all text-sm font-semibold hover:bg-blue-500/40 hover:duration-100 hover:scale-105 active:bg-blue-500/50 active:scale-100 text-white"
        >
            {day}
        </button>
    );
}