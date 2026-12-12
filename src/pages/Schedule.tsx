import { useEffect, useState } from "react";
import Header from "../components/Header";
import SiteLogo from "../components/SiteLogo";
import Footer from "../components/Footer";
import CloseIcon from "../components/CloseIcon";
import useInView from "../hooks/useInView";
import useSchedule from "../hooks/useSchedule";
import { dateKey, type ScheduleEntry } from "../lib/schedule";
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
    const { schedule, status } = useSchedule();
    const [today] = useState(() => new Date());
    /* First day of the month on screen */
    const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const selectedKey = selectedDate ? keyOf(selectedDate) : null;

    /* Keeps the calendar on the same month as the chosen day */
    const selectDate = (date: Date) => {
        setSelectedDate(date);
        setViewDate(new Date(date.getFullYear(), date.getMonth(), 1));
    };

    /* Blank cells before the 1st so it lands under the right weekday */
    const firstWeekday = viewDate.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (number | null)[] = [
        ...Array<null>(firstWeekday).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    /* Pad the end so the last row is a full week */
    while (cells.length % 7 !== 0) cells.push(null);

    return (
        /* Phones stack the month above the days. From md: up it's three columns (the last one empty),
           equal thirds on desktop but never too narrow for the month name or the day boxes */
        <section className="grid bg-[#151515] px-6 py-12 sm:px-10 md:grid-cols-[minmax(14rem,1fr)_minmax(24rem,1fr)_minmax(0,1fr)] lg:px-16">
            {/* Month name, year and arrows */}
            <div className="mx-auto mb-6 flex w-full max-w-md items-end justify-between border-b-2 border-white/50 pb-4 font-['Bebas_Neue',sans-serif] text-white text-5xl md:mx-0 md:mb-0 md:block md:w-auto md:max-w-none md:text-right md:pr-5 md:mr-5 md:pb-0 md:border-b-0 md:border-r-2">
                <div>
                    {MONTHS[month]}
                    <div className="text-2xl text-white/50">{year}</div>
                </div>
                <div className="flex justify-end gap-2 md:mt-4">
                    <MonthButton label="Previous month" onClick={() => setViewDate(new Date(year, month - 1, 1))}>
                        &#8592;
                    </MonthButton>
                    <MonthButton label="Next month" onClick={() => setViewDate(new Date(year, month + 1, 1))}>
                        &#8594;
                    </MonthButton>
                </div>
            </div>
            <div className="mx-auto max-w-md md:max-w-5xl w-full">
                {/* Weekday labels - one per column */}
                <div className="grid grid-cols-7 gap-1 md:gap-2">
                    {WEEKDAYS.map((day) => (
                        <div
                            key={day}
                            className="text-center font-['Montserrat',sans-serif] text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-white/50 md:text-xs md:tracking-[0.2em]"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Day buttons - 7 columns, one row per week */}
                <div className="mt-3 grid grid-cols-7 gap-1 md:gap-2">
                    {cells.map((day, i) =>
                        day === null ? <div key={`blank-${i}`} /> : (
                            <CalendarButton
                                key={day}
                                day={day}
                                hasSchedule={schedule.has(dateKey(year, month, day))}
                                onClick={() => {
                                    selectDate(new Date(year, month, day));
                                    setPanelOpen(true);
                                }}
                            />
                        ),
                    )}
                </div>

                {status === "error" ? (
                    <p role="alert" className="mt-5 font-['Montserrat',sans-serif] text-sm text-red-400">
                        Couldn't load the schedule. Try refreshing the page.
                    </p>
                ) : null}
            </div>

            <DayPanel
                date={selectedDate}
                entries={(selectedKey && schedule.get(selectedKey)) || []}
                status={status}
                open={panelOpen}
                onSelectDate={selectDate}
                onClose={() => setPanelOpen(false)}
            />
        </section>
    );
}

function keyOf(date: Date) {
    return dateKey(date.getFullYear(), date.getMonth(), date.getDate());
}

function MonthButton({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            className="h-11 w-11 md:h-10 md:w-10 border border-white/30 text-lg text-white transition-colors hover:border-blue-500 hover:bg-blue-500/40"
        >
            {children}
        </button>
    );
}

function CalendarButton({ day, hasSchedule, onClick }: { day: number; hasSchedule: boolean; onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="relative aspect-square  w-full border font-['Montserrat',sans-serif] transition-all text-sm font-semibold hover:bg-blue-500/40 hover:duration-100 hover:scale-105 active:bg-blue-500/50 active:scale-100 text-white"
        >
            {day}
            {/* Dot on days that have something scheduled */}
            {hasSchedule ? (
                <span
                    className="absolute bottom-[14%] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-blue-500"
                    aria-hidden="true"
                />
            ) : null}
        </button>
    );
}

/* Day panel - slides in from the right. A sidebar on desktop, the whole screen on phones */
function DayPanel({
    date,
    entries,
    status,
    open,
    onSelectDate,
    onClose,
}: {
    date: Date | null;
    entries: ScheduleEntry[];
    status: "loading" | "ok" | "error";
    open: boolean;
    onSelectDate: (date: Date) => void;
    onClose: () => void;
}) {
    /* Escape closes the panel */
    useEffect(() => {
        if (!open) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [open, onClose]);

    const emptyText = { loading: "Loading...", error: "Couldn't load the schedule.", ok: "Nothing scheduled." }[status];

    return (
        <aside
            aria-label="Day schedule"
            data-day-panel
            inert={!open}
            className={`fixed right-0 top-0 z-300 flex h-dvh w-full flex-col border-l border-white/10 bg-[#1f1f1f] font-['Montserrat',sans-serif] text-white transition-transform duration-300 ease-out motion-reduce:transition-none md:block md:h-full md:w-96 md:overflow-y-auto md:p-8 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
            {/* An X in the same spot as the menu's on phones, the word "Close" on desktop */}
            <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="mt-7 mr-4 flex h-12 w-12 shrink-0 items-center justify-center self-end text-sm sm:mt-10 sm:mr-8 md:m-0 md:inline md:h-auto md:w-auto md:text-white/60 md:hover:text-white"
            >
                <CloseIcon className="md:hidden" />
                <span className="hidden md:inline">Close</span>
            </button>

            {/* On phones only this part scrolls. The key resets it to the top for each day */}
            {date ? (
                <div
                    key={date.getTime()}
                    className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-8 sm:px-10 md:overflow-visible md:p-0"
                >
                    <p className="mt-2 md:mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                        {date.toLocaleDateString("en-US", { weekday: "long" })}
                    </p>
                    <h3 className="mt-1 font-['Bebas_Neue',sans-serif] text-5xl leading-none tracking-[0.04em]">
                        {MONTHS[date.getMonth()]} {date.getDate()}
                    </h3>
                    <div className="mt-4 h-0.5 w-16 bg-blue-500" aria-hidden="true" />

                    {entries.length === 0 ? <p className="mt-8 text-sm text-white/50">{emptyText}</p> : null}
                    {entries.map((entry, i) => (
                        <DayEntry key={i} entry={entry} />
                    ))}
                </div>
            ) : null}

            {/* Flip through days without going back to the calendar */}
            {date ? (
                <div className="flex shrink-0 justify-between border-t border-white/10 px-6 py-4 sm:px-10 md:hidden">
                    <DayStepButton date={addDays(date, -1)} direction="previous" onSelectDate={onSelectDate} />
                    <DayStepButton date={addDays(date, 1)} direction="next" onSelectDate={onSelectDate} />
                </div>
            ) : null}
        </aside>
    );
}

function addDays(date: Date, days: number) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function DayStepButton({
    date,
    direction,
    onSelectDate,
}: {
    date: Date;
    direction: "previous" | "next";
    onSelectDate: (date: Date) => void;
}) {
    const label = `${WEEKDAYS[date.getDay()]} ${date.getDate()}`;

    return (
        <button
            type="button"
            aria-label={`${direction === "previous" ? "Previous" : "Next"} day, ${date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}`}
            onClick={() => onSelectDate(date)}
            className="h-12 border border-white/30 px-5 font-['Bebas_Neue',sans-serif] text-xl tracking-[0.04em] transition-colors hover:border-blue-500 hover:bg-blue-500/40 active:bg-blue-500/50"
        >
            {direction === "previous" ? `← ${label}` : `${label} →`}
        </button>
    );
}

/* One row of the sheet: time and place, then each group's workout, then notes */
function DayEntry({ entry }: { entry: ScheduleEntry }) {
    return (
        <div className="mt-8">
            {entry.time || entry.location ? (
                <p className="text-sm font-semibold">
                    {[entry.time, entry.location].filter(Boolean).join("  ·  ")}
                </p>
            ) : null}

            <div className="mt-4 space-y-3">
                {entry.groups.map((group, i) => (
                    <div key={i} className="border-l-4 border-blue-500 bg-white/5 px-4 py-3">
                        {group.name ? (
                            <p className="font-['Bebas_Neue',sans-serif] text-2xl leading-none tracking-[0.04em]">
                                {group.name}
                            </p>
                        ) : null}
                        {group.athletes.length > 0 ? (
                            <p className="mt-1 text-xs leading-relaxed text-white/60">{group.athletes.join(", ")}</p>
                        ) : null}
                        {/* pre-line keeps line breaks typed into the sheet cell */}
                        {group.workout ? (
                            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{group.workout}</p>
                        ) : null}
                    </div>
                ))}
            </div>

            {entry.notes ? (
                <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Notes</p>
                    <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-white/80">{entry.notes}</p>
                </div>
            ) : null}
        </div>
    );
}
