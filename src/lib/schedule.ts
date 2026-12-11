import { fetchCsv, parseCsv } from "./sheets";

/*
 * The schedule comes from a Google Sheet with two tabs. Start from templates/schedule-template.xlsx.
 *
 *   "Schedule" tab - one row per day. Each group is a pair of columns: who, then their workout.
 *        Date  | Time    | Location | Group 1 | Workout 1  | Group 2       | Workout 2 | Notes
 *        12/14 | 3:30 PM | Track    | Varsity | 6x800 @ 5k | Sam, Alex     | 3mi easy  | Bring spikes
 *
 *      A Group cell can be:
 *        Varsity                 a saved group - its athletes come from the Groups tab
 *        Sam, Alex               just these people, for this day
 *        Hill crew: Sam, Alex    a new group name with these people, for this day
 *        (blank)                 everyone
 *
 *      For more groups in a day, add more Group / Workout column pairs. Columns can be in any order,
 *      as long as each Workout column is directly right of its Group column.
 *
 *   "Groups" tab - one column per saved group. Name on top, athletes listed underneath.
 *
 * Publish each tab: File > Share > Publish to web > pick the tab > "Comma-separated values (.csv)".
 * Paste the two links below. Edits reach the site within about 5 minutes.
 */
const SCHEDULE_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSbdTfGzIrYPJSFiCULR7Cc3R1mH6-LveuBKOQIuhBPRJQyXWL6yHRXyQbK7rrjLLMWjdpR5RAjV9sT/pub?gid=654771047&single=true&output=csv";
const GROUPS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSbdTfGzIrYPJSFiCULR7Cc3R1mH6-LveuBKOQIuhBPRJQyXWL6yHRXyQbK7rrjLLMWjdpR5RAjV9sT/pub?gid=332787167&single=true&output=csv";

export type Group = { name: string; athletes: string[]; workout: string };
export type ScheduleEntry = { time: string; location: string; groups: Group[]; notes: string };

/* Entries by date key ("2026-12-14"). A date repeated in the sheet gets more than one entry. */
export type Schedule = Map<string, ScheduleEntry[]>;

type SavedGroups = Map<string, { name: string; athletes: string[] }>;

export async function loadSchedule(): Promise<Schedule> {
    if (!SCHEDULE_CSV_URL) {
        /* No sheet connected yet: show sample data in development, nothing on the live site */
        if (!import.meta.env.DEV) return new Map();
        const sample = await import("./sampleSchedule");
        return toSchedule(parseCsv(sample.scheduleCsv()), toSavedGroups(parseCsv(sample.groupsCsv)));
    }

    const [schedule, groups] = await Promise.all([
        fetchCsv(SCHEDULE_CSV_URL),
        /* Without the Groups tab the schedule still works, just without saved athlete lists */
        GROUPS_CSV_URL
            ? fetchCsv(GROUPS_CSV_URL).catch((e: unknown) => {
                  console.warn("Couldn't load the Groups tab", e);
                  return [];
              })
            : [],
    ]);
    return toSchedule(schedule, toSavedGroups(groups));
}

/* Key for looking a day up in the schedule. Month is 0-11, like Date. */
export function dateKey(year: number, month: number, day: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function toSchedule(table: string[][], saved: SavedGroups): Schedule {
    const headers = (table[0] ?? []).map((h) => h.trim().toLowerCase());
    const groupColumns = headers.flatMap((h, i) => (h.startsWith("group") ? [i] : []));
    const schedule: Schedule = new Map();

    for (const row of table.slice(1)) {
        const cell = (i: number) => (row[i] ?? "").trim();
        const column = (name: string) => cell(headers.indexOf(name));

        const entry: ScheduleEntry = {
            time: column("time"),
            location: column("location"),
            notes: column("notes"),
            groups: groupColumns
                .filter((i) => cell(i) !== "" || cell(i + 1) !== "")
                .map((i) => ({ ...toGroup(cell(i), saved), workout: cell(i + 1) })),
        };

        /* Dates can be filled in ahead of time, so skip days with nothing planned yet */
        if (!entry.time && !entry.location && !entry.notes && entry.groups.length === 0) continue;

        const key = parseDate(column("date"));
        if (!key) {
            console.warn("Schedule row skipped, couldn't read its date:", row);
            continue;
        }
        schedule.set(key, [...(schedule.get(key) ?? []), entry]);
    }
    return schedule;
}

/* Reads the Groups tab: row 1 is group names, athletes are listed down each column */
function toSavedGroups(table: string[][]): SavedGroups {
    const saved: SavedGroups = new Map();
    (table[0] ?? []).forEach((header, i) => {
        const name = header.trim();
        if (!name) return;
        const athletes = table.slice(1).map((row) => (row[i] ?? "").trim()).filter(Boolean);
        saved.set(name.toLowerCase(), { name, athletes });
    });
    return saved;
}

/* Reads one Group cell. See the formats at the top of this file. */
function toGroup(text: string, saved: SavedGroups): { name: string; athletes: string[] } {
    if (text === "") return { name: "Everyone", athletes: [] };

    const colon = text.indexOf(":");
    const name = colon === -1 ? text : text.slice(0, colon).trim();
    const athletes = colon === -1 ? [] : splitNames(text.slice(colon + 1));
    if (athletes.length > 0) return { name, athletes };

    const match = saved.get(name.toLowerCase());
    if (match) return match;

    const names = splitNames(name);
    return names.length > 1 ? { name: "", athletes: names } : { name, athletes: [] };
}

function splitNames(text: string) {
    return text.split(/[,\n]/).map((n) => n.trim()).filter(Boolean);
}

const MONTH_NAMES = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/* Turns the ways Google Sheets can show a date (12/14, Mon 12/14/2026, Dec 14, 2026-12-14...) into a date key */
function parseDate(text: string): string | null {
    const monthIndex = (name: string) => MONTH_NAMES.indexOf(name.slice(0, 3).toLowerCase());
    let match: RegExpMatchArray | null;

    if ((match = text.match(/(\d{4})-(\d{1,2})-(\d{1,2})/))) {
        return toKey(Number(match[2]) - 1, Number(match[3]), match[1]);
    }
    if ((match = text.match(/(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?/))) {
        return toKey(Number(match[1]) - 1, Number(match[2]), match[3]);
    }
    if ((match = text.match(/([a-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?\b/i))) {
        return toKey(monthIndex(match[1]), Number(match[2]), match[3]);
    }
    if ((match = text.match(/(\d{1,2})[\s-]([a-z]{3,9})(?:[\s-](\d{4}|\d{2}))?/i))) {
        return toKey(monthIndex(match[2]), Number(match[1]), match[3]);
    }
    return null;
}

function toKey(month: number, day: number, yearText?: string): string | null {
    const year = yearText ? Number(yearText) + (yearText.length === 2 ? 2000 : 0) : closestYear(month, day);

    /* Reject dates that don't exist, like 2/30 */
    const date = new Date(year, month, day);
    if (date.getMonth() !== month || date.getDate() !== day) return null;
    return dateKey(year, month, day);
}

/* For dates typed without a year: whichever year puts the date nearest to today */
function closestYear(month: number, day: number) {
    const today = new Date();
    const thisYear = today.getFullYear();
    const distance = (year: number) => Math.abs(new Date(year, month, day).getTime() - today.getTime());
    return [thisYear, thisYear - 1, thisYear + 1].reduce((best, y) => (distance(y) < distance(best) ? y : best));
}
