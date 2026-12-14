import LegalPage, {type LegalSection} from "../components/layout/LegalPage.tsx";
import {getMoinEmail, getMoinMailto} from "../utils/email.ts";
import {usePageMeta} from "../hooks/usePageMeta.ts";

const sections: LegalSection[] = [
    {
        id: "verantwortlich",
        title: "Wer verantwortlich ist",
        content: (
            <>
                <address className="not-italic">
                    Verein zur Förderung von Kunst und Kultur in den Veringhöfen e.V.<br/>
                    Am Veringhof 23a<br/>
                    21107 Hamburg
                </address>
                <p>
                    E-Mail: <a href={getMoinMailto()}>{getMoinEmail()}</a>
                </p>
            </>
        ),
    },
    {
        id: "besuch",
        title: "Was beim Besuch passiert",
        content: (
            <>
                <p>
                    Die Website liegt bei Vercel Inc. in den USA. Wenn du eine Seite aufrufst,
                    speichert Vercel automatisch technische Zugriffsdaten:
                </p>
                <ul>
                    <li>deine IP-Adresse</li>
                    <li>Datum und Uhrzeit</li>
                    <li>die aufgerufene Seite oder Datei</li>
                    <li>Browser und Betriebssystem</li>
                    <li>die Seite, von der du gekommen bist</li>
                </ul>
                <p>
                    Diese Daten braucht Vercel, um die Seite auszuliefern und vor Angriffen zu
                    schützen. Sie werden nur begrenzte Zeit gespeichert und nicht mit anderen
                    Daten zusammengeführt. Rechtsgrundlage ist unser berechtigtes Interesse an
                    einer sicheren, funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO).
                </p>
                <p>
                    Vercel ist nach dem EU-US Data Privacy Framework zertifiziert. Für die
                    Übermittlung in die USA gilt damit ein Angemessenheitsbeschluss der
                    EU-Kommission (Art. 45 DSGVO). Mehr dazu in
                    den <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">Datenschutzhinweisen von Vercel</a>.
                </p>
            </>
        ),
    },
    {
        id: "email",
        title: "Wenn du uns schreibst",
        content: (
            <p>
                Schreibst du uns eine E-Mail, nutzen wir deine Adresse und deine Nachricht nur,
                um dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO, bei Fragen zur Teilnahme
                Art. 6 Abs. 1 lit. b DSGVO). Ist dein Anliegen erledigt, löschen wir die Daten,
                sofern keine gesetzliche Aufbewahrungspflicht besteht.
            </p>
        ),
    },
    {
        id: "links",
        title: "Links zu Instagram, Facebook und Künstler*innen",
        content: (
            <p>
                Das sind einfache Links. Solange du sie nicht anklickst, erfahren diese Anbieter
                nichts von deinem Besuch. Nach dem Klick bist du auf ihrer Seite, und es gelten
                ihre Datenschutzbestimmungen.
            </p>
        ),
    },
    {
        id: "rechte",
        title: "Deine Rechte",
        content: (
            <>
                <p>Du kannst jederzeit von uns verlangen:</p>
                <ul>
                    <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
                    <li>Berichtigung falscher Daten (Art. 16 DSGVO)</li>
                    <li>Löschung (Art. 17 DSGVO)</li>
                    <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                    <li>Herausgabe deiner Daten in gängigem Format (Art. 20 DSGVO)</li>
                </ul>
                <p>
                    Außerdem kannst du der Verarbeitung widersprechen, soweit sie auf unserem
                    berechtigten Interesse beruht (Art. 21 DSGVO). Schreib uns dafür einfach
                    eine E-Mail.
                </p>
                <p>
                    Wenn du meinst, dass wir gegen Datenschutzrecht verstoßen, kannst du dich bei
                    einer Aufsichtsbehörde beschweren (Art. 77 DSGVO). In Hamburg ist das
                    der <a href="https://datenschutz-hamburg.de" target="_blank" rel="noopener noreferrer">Hamburgische Beauftragte für Datenschutz und Informationsfreiheit</a>.
                </p>
            </>
        ),
    },
];

export default function Datenschutz() {
    usePageMeta({
        title: "Datenschutz",
        description: "Welche Daten beim Besuch der Website der Elbinsel Kunst- und Ateliertage verarbeitet werden und welche Rechte du hast.",
        path: "/datenschutz",
    });

    return (
        <LegalPage
            title="Datenschutz"
            lead={
                <p>
                    Kurz gesagt: Diese Seite setzt keine Cookies, zählt keine Besucher und bindet
                    nichts von Dritten ein. Es gibt keine Formulare und keine Konten. Daten fallen
                    nur an, weil der Server die Seite ausliefern muss, oder wenn du uns von dir aus
                    schreibst.
                </p>
            }
            sections={sections}
            footnote="Stand: Dezember 2026"
        />
    );
}
