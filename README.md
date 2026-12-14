# Elbinsel Kunst- und Ateliertage

Informationsseite für die **Elbinsel Kunst- und Ateliertage** in Hamburg-Wilhelmsburg und auf der Veddel.
Besucher*innen finden hier teilnehmende Künstler*innen, Orte und das Veranstaltungsprogramm.

Live: [www.kunstundateliertage.de](https://www.kunstundateliertage.de)

## Tech-Stack

- React 19 mit TypeScript
- Vite (Build)
- Tailwind CSS 4
- Motion (`motion/react`) für Animationen
- React Router
- Hosting auf Vercel (reine statische Seite, kein Backend)

## Lokal starten

```bash
npm ci          # Abhängigkeiten installieren
npm run dev     # Entwicklungsserver auf http://localhost:5173
npm run build   # Produktions-Build nach dist/
npm run lint    # Code prüfen
```

## Aufbau

```
src/
  pages/        Seiten: Home, Programm, Impressum
  components/   Layout (Navbar, Header) und Unterkomponenten (Karten, Filter, ...)
  data/         Inhalte: Künstler*innen, Orte, Events, Texte
  hooks/        usePageMeta (Seitentitel, Beschreibung, Canonical-Link)
  utils/        Hilfsfunktionen
```

## Neues Jahr vorbereiten

1. `src/data/SiteConfig.ts`: Ausgabe, Jahr, Datum und Veranstaltungstage anpassen.
2. `src/data/ProgramData.ts`: Orte und Künstler*innen aktualisieren, Flyer-Link ersetzen.
3. `src/data/EventData.ts`: Programmpunkte aktualisieren.
4. `index.html`: Titel und Beschreibung für Suchmaschinen und Link-Vorschauen anpassen.

## Deployment

Vercel baut jeden Push automatisch. Der Zweig `dev` bekommt eine Vorschau-URL,
`main` ist die Live-Seite. Sicherheits-Header, Caching und Weiterleitungen stehen in `vercel.json`.
