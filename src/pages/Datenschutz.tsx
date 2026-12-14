import {motion} from "motion/react";
import PageTransition from "../components/layout/PageTransitions.tsx";
import Header from "../components/layout/Header.tsx";
import {datenschutzHeader, datenschutzSections, datenschutzStand} from "../data/DatenschutzData.ts";
import {usePageMeta} from "../hooks/usePageMeta.ts";

export default function Datenschutz() {
    usePageMeta({
        title: datenschutzHeader.title,
        description: datenschutzHeader.description,
        path: "/datenschutz",
    });

    return (
        <PageTransition>
            <Header
                tagline={datenschutzHeader.tagline}
                title={datenschutzHeader.title}
            />
            <section className="mt-8 mb-8 w-full max-w-3xl flex flex-col gap-6 max-sm:mt-4">
                {datenschutzSections.map((section, i) => (
                    <motion.article
                        key={section.title}
                        className="rounded-4xl border-2 border-zinc-800 p-4 text-zinc-800 shadow-sm sm:p-8"
                        initial={{opacity: 0, y: 24}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.35, delay: 0.05 * i}}
                    >
                        <h2 className="text-2xl max-sm:text-xl font-black text-neutral-950">
                            {section.title}
                        </h2>
                        <div className="mt-2 space-y-2 leading-7">
                            {section.paragraphs.map(text => (
                                <p key={text}>{text}</p>
                            ))}
                            {section.list && (
                                <ul className="list-disc pl-6 space-y-1">
                                    {section.list.map(item => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            )}
                            {section.links?.map(link => (
                                <p key={link.href}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-bold text-blue-700 underline-offset-2 hover:underline hover:text-blue-900"
                                    >
                                        {link.label}
                                    </a>
                                </p>
                            ))}
                        </div>
                    </motion.article>
                ))}
                <p className="text-sm text-zinc-500 text-center">Stand: {datenschutzStand}</p>
            </section>
        </PageTransition>
    );
}
