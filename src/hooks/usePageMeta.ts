import {useEffect} from "react";
import {siteConfig, siteTitle} from "../data/SiteConfig.ts";

interface PageMeta {
    // Seitentitel ohne den Namen der Veranstaltung, z. B. "Programm".
    title?: string;
    description?: string;
    // Pfad der Seite, z. B. "/programm". Wird für den Canonical-Link genutzt.
    path: string;
}

function setMeta(selector: string, attribute: "content" | "href", value: string) {
    const element = document.head.querySelector(selector);
    if (element) element.setAttribute(attribute, value);
}

// Setzt Titel, Beschreibung und Canonical-Link je Seite,
// damit Suchmaschinen jede Unterseite einzeln erkennen.
export function usePageMeta({title, description, path}: PageMeta) {
    useEffect(() => {
        document.title = title ? `${title} – ${siteTitle}` : siteTitle;
        if (description) setMeta('meta[name="description"]', "content", description);
        setMeta('link[rel="canonical"]', "href", `${siteConfig.siteUrl}${path}`);
    }, [title, description, path]);
}
