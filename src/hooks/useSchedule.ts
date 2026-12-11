import { useEffect, useState } from "react";
import { loadSchedule, type Schedule } from "../lib/schedule";

/* Loads the schedule from the Google Sheet once when the page opens */
export default function useSchedule() {
    const [schedule, setSchedule] = useState<Schedule>(new Map());
    const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

    useEffect(() => {
        let cancelled = false;
        loadSchedule().then(
            (result) => {
                if (cancelled) return;
                setSchedule(result);
                setStatus("ok");
            },
            (e: unknown) => {
                if (cancelled) return;
                console.error("Couldn't load the schedule", e);
                setStatus("error");
            },
        );
        return () => {
            cancelled = true;
        };
    }, []);

    return { schedule, status };
}
