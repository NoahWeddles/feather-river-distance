import { useCallback, useEffect, useState } from "react";

/*
 * Prototype: read values from a Google Sheet and show them on the site.
 *
 * Sheet setup (no API key, no backend):
 *   1. Column A = key, column B = value. Row 1 is a header row ("key", "value").
 *        key           | value
 *        announcement  | Practice moved to 5pm Thursday
 *        next_meet     | Dec 14 - Yuba City
 *   2. File > Share > Publish to web > pick the sheet tab > "Comma-separated values (.csv)" > Publish.
 *   3. Copy the link it gives you and paste it below (or into SHEET_CSV_URL).
 *
 * Edits in the sheet show up on the site after Google refreshes the published copy (usually within ~5 minutes).
 */
const SHEET_CSV_URL = "";
const STORAGE_KEY = "prototype-sheet-url";

type Row = { key: string; value: string };

export default function PrototypeSheets() {
    const [savedUrl] = useState(() => localStorage.getItem(STORAGE_KEY) ?? SHEET_CSV_URL);
    const [url, setUrl] = useState(savedUrl);
    const [rows, setRows] = useState<Row[]>([]);
    const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(savedUrl ? "loading" : "idle");
    const [error, setError] = useState("");
    const [fetchedAt, setFetchedAt] = useState<Date | null>(null);

    /* Fetch the sheet and put the result (or the error) into state */
    const load = useCallback((csvUrl: string) => {
        fetchSheet(csvUrl).then(
            (result) => {
                setRows(result);
                setFetchedAt(new Date());
                setStatus("ok");
            },
            (e: unknown) => {
                setError(e instanceof Error ? e.message : String(e));
                setStatus("error");
            },
        );
    }, []);

    /* Load once on open if a URL is already saved */
    useEffect(() => {
        if (savedUrl) load(savedUrl);
    }, [load, savedUrl]);

    const announcement = rows.find((r) => r.key === "announcement")?.value;

    return (
        <div className="min-h-screen bg-[#151515] px-6 py-16 font-['Montserrat',sans-serif] text-white sm:px-10">
            <div className="mx-auto max-w-3xl">
                <h1 className="font-['Bebas_Neue',sans-serif] text-6xl tracking-[0.04em]">Google Sheets prototype</h1>
                <p className="mt-3 text-sm text-white/60">
                    Paste a Google Sheet "Publish to web" CSV link. Column A is the key, column B is the value.
                </p>

                {/* URL input */}
                <form
                    className="mt-8 flex flex-col gap-3 sm:flex-row"
                    onSubmit={(e) => {
                        e.preventDefault();
                        localStorage.setItem(STORAGE_KEY, url);
                        setStatus("loading");
                        load(url);
                    }}
                >
                    <input
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://docs.google.com/spreadsheets/d/e/.../pub?output=csv"
                        className="min-w-0 flex-1 border border-white/20 bg-black/30 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                    <button type="submit" className="bg-blue-500 px-6 py-3 text-sm font-semibold hover:bg-blue-400">
                        {status === "loading" ? "Loading..." : "Load / Refresh"}
                    </button>
                </form>

                {status === "error" ? <p className="mt-4 text-sm text-red-400">{error}</p> : null}
                {fetchedAt ? (
                    <p className="mt-4 text-xs text-white/40">Last fetched {fetchedAt.toLocaleTimeString()}</p>
                ) : null}

                {/* Example of using one value on the site */}
                <section className="mt-12">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                        Example: the "announcement" key as a site banner
                    </h2>
                    <div className="mt-4 border-l-4 border-blue-500 bg-white/5 px-5 py-4 text-lg">
                        {announcement ?? <span className="text-white/40">No "announcement" row in the sheet yet.</span>}
                    </div>
                </section>

                {/* Everything that came back */}
                <section className="mt-12">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">All rows from the sheet</h2>
                    <table className="mt-4 w-full text-left text-sm">
                        <thead className="text-white/50">
                            <tr>
                                <th className="border-b border-white/10 py-2 pr-4 font-semibold">Key</th>
                                <th className="border-b border-white/10 py-2 font-semibold">Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((r) => (
                                <tr key={r.key}>
                                    <td className="border-b border-white/5 py-2 pr-4 font-mono text-blue-300">{r.key}</td>
                                    <td className="border-b border-white/5 py-2">{r.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {rows.length === 0 ? <p className="mt-4 text-sm text-white/40">Nothing loaded yet.</p> : null}
                </section>
            </div>
        </div>
    );
}

/* Downloads the published CSV and returns its key/value rows */
async function fetchSheet(csvUrl: string): Promise<Row[]> {
    const res = await fetch(csvUrl, { cache: "no-store" });
    if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
    const text = await res.text();
    if (text.trimStart().startsWith("<")) {
        throw new Error("Got a web page instead of CSV. Use the 'Publish to web' CSV link, not the normal share link.");
    }
    return toRows(parseCsv(text));
}

/* Turns CSV rows into key/value pairs, skipping the header row and blank keys */
function toRows(table: string[][]): Row[] {
    return table
        .slice(1)
        .map(([key = "", value = ""]) => ({ key: key.trim(), value: value.trim() }))
        .filter((r) => r.key !== "");
}

/* Small CSV parser: handles quoted cells, commas and line breaks inside quotes, and "" escapes */
function parseCsv(text: string): string[][] {
    const rows: string[][] = [];
    let row: string[] = [];
    let cell = "";
    let quoted = false;

    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (quoted) {
            if (ch === '"' && text[i + 1] === '"') {
                cell += '"';
                i++;
            } else if (ch === '"') {
                quoted = false;
            } else {
                cell += ch;
            }
        } else if (ch === '"') {
            quoted = true;
        } else if (ch === ",") {
            row.push(cell);
            cell = "";
        } else if (ch === "\n" || ch === "\r") {
            if (ch === "\r" && text[i + 1] === "\n") i++;
            row.push(cell);
            rows.push(row);
            row = [];
            cell = "";
        } else {
            cell += ch;
        }
    }
    if (cell !== "" || row.length > 0) {
        row.push(cell);
        rows.push(row);
    }
    return rows;
}
