import type {HeaderData} from "./Types.ts";
import {getMoinEmail} from "../utils/email.ts";

export const datenschutzHeader: HeaderData = {
    tagline: "Rechtliches",
    title: "Datenschutz",
    description: "Welche Daten beim Besuch dieser Website verarbeitet werden, zu welchem Zweck und welche Rechte du hast.",
};

export interface DatenschutzSection {
    title: string;
    paragraphs: string[];
    list?: string[];
    links?: { label: string; href: string }[];
}

export const datenschutzStand = "Dezember 2026";

export const datenschutzSections: DatenschutzSection[] = [
    {
        title: "Verantwortlich",
        paragraphs: [
            "Verantwortlich für die Datenverarbeitung auf dieser Website ist der Verein zur Förderung von Kunst und Kultur in den Veringhöfen e.V., Am Veringhof 23a, 21107 Hamburg.",
            `E-Mail: ${getMoinEmail()}`,
        ],
    },
    {
        title: "Das Wichtigste in Kürze",
        paragraphs: [
            "Diese Website ist ein reines Informationsangebot. Wir setzen keine Cookies, nutzen keine Analyse- oder Tracking-Werkzeuge und binden keine Inhalte von Dritten ein. Es gibt keine Formulare und keine Benutzerkonten.",
            "Personenbezogene Daten werden nur verarbeitet, soweit das technisch nötig ist, um die Website auszuliefern, oder wenn du uns von dir aus eine E-Mail schreibst.",
        ],
    },
    {
        title: "Hosting bei Vercel",
        paragraphs: [
            "Die Website wird bei Vercel Inc. (USA) gehostet. Wenn du die Website aufrufst, verarbeitet Vercel automatisch technische Zugriffsdaten (Server-Logfiles). Dazu gehören:",
        ],
        list: [
            "IP-Adresse",
            "Datum und Uhrzeit des Zugriffs",
            "aufgerufene Seite oder Datei",
            "Browser und Betriebssystem",
            "die Seite, von der aus du gekommen bist (Referrer)",
        ],
        links: [
            {label: "Datenschutzhinweise von Vercel", href: "https://vercel.com/legal/privacy-notice"},
        ],
    },
    {
        title: "Zweck und Rechtsgrundlage",
        paragraphs: [
            "Die Zugriffsdaten werden verarbeitet, um die Website auszuliefern, ihre Stabilität und Sicherheit zu gewährleisten und Angriffe abzuwehren. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und funktionsfähigen Internetauftritt (Art. 6 Abs. 1 lit. f DSGVO). Die Logfiles werden von Vercel nur für begrenzte Zeit gespeichert und nicht mit anderen Daten zusammengeführt.",
            "Vercel Inc. ist nach dem EU-US Data Privacy Framework zertifiziert. Für die Übermittlung in die USA besteht damit ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).",
        ],
    },
    {
        title: "Kontakt per E-Mail",
        paragraphs: [
            "Wenn du uns eine E-Mail schreibst, verarbeiten wir deine E-Mail-Adresse und den Inhalt deiner Nachricht, um deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. f DSGVO, bei Anfragen zu einer Teilnahme Art. 6 Abs. 1 lit. b DSGVO). Wir löschen die Daten, sobald deine Anfrage erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",
        ],
    },
    {
        title: "Links zu anderen Websites",
        paragraphs: [
            "Diese Website enthält Links zu Instagram, Facebook und zu Websites der Künstler*innen. Das sind einfache Links: Beim Laden unserer Seite werden keine Daten an diese Anbieter übertragen. Erst wenn du einen Link anklickst, verlässt du unsere Website, und es gelten die Datenschutzbestimmungen des jeweiligen Anbieters.",
        ],
    },
    {
        title: "Deine Rechte",
        paragraphs: [
            "Du hast gegenüber uns jederzeit folgende Rechte bezüglich deiner personenbezogenen Daten:",
        ],
        list: [
            "Auskunft (Art. 15 DSGVO)",
            "Berichtigung (Art. 16 DSGVO)",
            "Löschung (Art. 17 DSGVO)",
            "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
            "Datenübertragbarkeit (Art. 20 DSGVO)",
            "Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21 DSGVO)",
            "Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO)",
        ],
        links: [
            {
                label: "Zuständig in Hamburg: Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit",
                href: "https://datenschutz-hamburg.de",
            },
        ],
    },
];
