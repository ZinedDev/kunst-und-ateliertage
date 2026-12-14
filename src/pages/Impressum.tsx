import LegalPage, {type LegalSection} from "../components/layout/LegalPage.tsx";
import {getMoinEmail, getMoinMailto} from "../utils/email.ts";
import {usePageMeta} from "../hooks/usePageMeta.ts";

const sections: LegalSection[] = [
    {
        id: "verantwortlich",
        title: "Verantwortlich für den Inhalt",
        content: (
            <>
                <p>Verantwortlich im Sinne des Presserechts für kunstundateliertage.de:</p>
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
        id: "organisation",
        title: "Organisation",
        content: (
            <p>
                Die Elbinsel Kunst- und Ateliertage werden ehrenamtlich von der PR-AG
                des Atelierhaus 23 organisiert.
            </p>
        ),
    },
    {
        id: "haftung",
        title: "Haftung für Links",
        content: (
            <p>
                Wir prüfen Inhalte sorgfältig, übernehmen aber keine Haftung für die Inhalte
                externer Links. Für verlinkte Seiten sind ausschließlich deren Betreiber
                verantwortlich.
            </p>
        ),
    },
    {
        id: "urheberrecht",
        title: "Urheberrecht",
        content: (
            <p>
                Alle Rechte, insbesondere das Recht auf Vervielfältigung, Verbreitung und
                Übersetzung, bleiben vorbehalten. Abbildungen dürfen nur mit Genehmigung der
                jeweiligen Künstler*innen vervielfältigt, verbreitet oder elektronisch
                verarbeitet werden.
            </p>
        ),
    },
];

export default function Impressum() {
    usePageMeta({
        title: "Impressum",
        description: "Impressum der Elbinsel Kunst- und Ateliertage: Verantwortliche, Kontakt und rechtliche Hinweise.",
        path: "/impressum",
    });

    return <LegalPage title="Impressum" sections={sections}/>;
}
