/* Placeholder data shown in development until a Google Sheet is connected in schedule.ts */

const DAYS = [
    '3:30 PM,Track,Varsity,"6x800 @ 5k pace\n90 sec rest",JV,4x800 @ 5k pace,"New runners: Riley, Casey",2 miles easy,Bring spikes and water',
    "3:30 PM,River path,Varsity,7 miles easy,JV,5 miles easy,,,",
    ",,,Off,,,,,",
    '4:00 PM,Hill loop,"Sam, Jordan, Morgan",8x hill sprints,JV,30 min easy + strides,,,',
    "3:30 PM,Park,,3 mile shakeout,,,,,Meet tomorrow - pack your uniform tonight",
    "9:00 AM,Yuba City,Varsity,Race 5k,JV,Race 2 mile,,,Bus leaves at 7:15",
    "",
];

/* Fills from a few days ago through the next few weeks so there's always something to look at */
export function scheduleCsv() {
    const today = new Date();
    const rows = Array.from({ length: 28 }, (_, i) => {
        const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 5 + i);
        return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()},${DAYS[i % DAYS.length]}`;
    });
    return ["Date,Time,Location,Group 1,Workout 1,Group 2,Workout 2,Group 3,Workout 3,Notes", ...rows].join("\n");
}

export const groupsCsv = `Varsity,JV
Sam,Riley
Jordan,Casey
Alex,Jamie
Morgan,`;
