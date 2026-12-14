import type {ReactNode} from "react";
import {NavLink} from "react-router";
import {legalItems} from "../../data/NavData.ts";
import PageTransition from "./PageTransitions.tsx";

export interface LegalSection {
    id: string;
    title: string;
    content: ReactNode;
}

interface LegalPageProps {
    title: string;
    lead?: ReactNode;
    sections: LegalSection[];
    footnote?: string;
}

// Gemeinsames Layout für Impressum und Datenschutz:
// gut lesbare Textspalte, links ein mitlaufendes Inhaltsverzeichnis.
export default function LegalPage({title, lead, sections, footnote}: LegalPageProps) {
    return (
        <PageTransition>
            <div className="w-full max-w-6xl py-10 sm:py-14">
                <nav aria-label="Rechtliche Seiten" className="flex gap-1 rounded-full bg-stone-100 p-1 w-fit">
                    {legalItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({isActive}) =>
                                `rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                                    isActive ? "bg-white text-tinte shadow-sm" : "text-tinte-leise hover:text-tinte"
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl [font-variation-settings:'opsz'_96]">
                    {title}
                </h1>

                <div className="mt-10 grid gap-10 lg:grid-cols-[14rem_1fr] lg:gap-16">
                    <aside className="hidden lg:block">
                        <nav aria-label="Inhalt" className="sticky top-24">
                            <p className="text-sm text-tinte-leise">Auf dieser Seite</p>
                            <ul className="mt-3 space-y-2 border-l-2 border-kai">
                                {sections.map(section => (
                                    <li key={section.id}>
                                        <a
                                            href={`#${section.id}`}
                                            className="-ml-0.5 block border-l-2 border-transparent pl-4 text-sm leading-6 text-tinte-leise hover:border-elbinsel hover:text-tinte"
                                        >
                                            {section.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </aside>

                    <article className="max-w-[65ch] text-[17px] leading-[1.7]">
                        {lead && (
                            <div className="mb-12 rounded-2xl bg-elbinsel-soft px-6 py-5 text-lg leading-8">
                                {lead}
                            </div>
                        )}

                        {sections.map(section => (
                            <section key={section.id} id={section.id} className="scroll-mt-24 [&+&]:mt-12">
                                <h2 className="text-2xl font-bold tracking-tight [font-variation-settings:'opsz'_48]">
                                    {section.title}
                                </h2>
                                <div className="mt-3 space-y-4 text-tinte [&_a]:font-semibold [&_a]:text-elbe [&_a]:underline [&_a]:decoration-kai [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:decoration-elbe [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_li]:marker:text-elbinsel">
                                    {section.content}
                                </div>
                            </section>
                        ))}

                        {footnote && <p className="mt-14 text-sm text-tinte-leise">{footnote}</p>}
                    </article>
                </div>
            </div>
        </PageTransition>
    );
}
