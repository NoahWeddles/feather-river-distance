/* Downloads a Google Sheet tab published as CSV and returns it as a table of cells */
export async function fetchCsv(csvUrl: string): Promise<string[][]> {
    const res = await fetch(csvUrl, { cache: "no-store" });
    if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
    const text = await res.text();
    if (text.trimStart().startsWith("<")) {
        throw new Error("Got a web page instead of CSV. Use the 'Publish to web' CSV link, not the normal share link.");
    }
    return parseCsv(text);
}

/* Small CSV parser: handles quoted cells, commas and line breaks inside quotes, and "" escapes */
export function parseCsv(text: string): string[][] {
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
