// Hinweis auf die Pause 2027, zurzeit der einzige Inhalt der Startseite.
// Die normale Startseite mit Logo, Datum und Knöpfen steht in Commit 9e6a0ed
// (src/pages/Home.tsx).
export default function PauseNotice() {
    return (
        <section
            aria-labelledby="pause-titel"
            className="w-full max-w-2xl rounded-2xl bg-elbinsel-soft px-6 py-7 text-left sm:px-9 sm:py-8"
        >
            <h2
                id="pause-titel"
                className="text-2xl font-bold tracking-tight text-balance sm:text-3xl [font-variation-settings:'opsz'_48]"
            >
                Kunst- und Ateliertage&nbsp;– eine Pause
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-[1.7] text-pretty">
                <p>Liebe Künstler*innen, Teilnehmende und Besucher*innen,</p>
                <p>
                    nach vielen wundervollen Jahren voller Kunst, Kreativität und Begegnungen
                    machen die Kunst- und Ateliertage in 2027 eine Pause.
                </p>
                <p>
                    Wir bedanken uns von Herzen bei allen, die diese besondere Veranstaltung
                    mitgestaltet, unterstützt und besucht haben.
                </p>
                <p>Wie es weitergeht, bleibt offen. Wir sagen erst einmal: Danke und auf Wiedersehen!</p>
                <p className="font-semibold">Das Orga-Team aus dem Atelierhaus&nbsp;23</p>
            </div>
        </section>
    );
}
