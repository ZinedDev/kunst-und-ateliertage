// Zentrale Angaben zur aktuellen Ausgabe der Kunst- und Ateliertage.
// Für ein neues Jahr reicht es, die Werte in dieser Datei anzupassen.

export const siteConfig = {
    siteUrl: "https://www.kunstundateliertage.de",
    edition: 14,
    name: "Elbinsel Kunst- und Ateliertage",
    year: 2026,
    dateLabel: "19.–20. September 2026",
    // Tage, an denen Programmpunkte stattfinden (für die Datumsfilter).
    eventDays: [
        {date: "2026-09-18", label: "Fr, 18.09."},
        {date: "2026-09-19", label: "Sa, 19.09."},
        {date: "2026-09-20", label: "So, 20.09."},
    ],
} as const;

export const siteTitle = `${siteConfig.edition}. ${siteConfig.name}`;

export type EventDay = (typeof siteConfig.eventDays)[number]["date"];

export function isEventDay(value: string | null): value is EventDay {
    return siteConfig.eventDays.some(day => day.date === value);
}
