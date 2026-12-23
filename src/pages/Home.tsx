import {Link} from "react-router";
import {motion} from "motion/react";
import {Download} from "lucide-react";
import PageTransition from "../components/layout/PageTransitions.tsx";
import PauseNotice from "../components/sub/PauseNotice.tsx";
import {flyerData} from "../data/ProgramData.ts";
import {siteConfig, siteTitle} from "../data/SiteConfig.ts";
import {usePageMeta} from "../hooks/usePageMeta.ts";
import homeLogo from "../assets/images/logo-home.webp";

export default function Home() {
    usePageMeta({path: "/"});

    return (
        <PageTransition>
            <section className="flex w-full max-w-3xl flex-col items-center py-12 text-center sm:py-20">
                <h1 className="sr-only">{siteTitle}</h1>
                <motion.img
                    initial={{opacity: 0, scale: 0.92}}
                    animate={{opacity: 1, scale: 1}}
                    transition={{duration: 0.6, type: "spring", stiffness: 90, damping: 14}}
                    src={homeLogo}
                    alt="Logo: 14. Elbinsel Kunst- und Ateliertage 2026"
                    width={560}
                    height={261}
                    fetchPriority="high"
                    className="w-full max-w-[560px] h-auto"
                />

                <PauseNotice/>

                <p className="mt-10 text-2xl font-semibold sm:text-3xl [font-variation-settings:'opsz'_48]">
                    {siteConfig.dateLabel}
                </p>
                <p className="mt-3 max-w-xl text-lg leading-8 text-tinte-leise">
                    Offene Ateliers, Werkstätten und Programm in Wilhelmsburg,
                    Kirchdorf, Georgswerder und auf der Veddel.
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <Link
                        to="/programm"
                        className="inline-flex h-12 items-center justify-center rounded-full bg-tinte px-7 text-base font-semibold text-white transition-colors hover:bg-elbe"
                    >
                        Programm ansehen
                    </Link>
                    <a
                        href={flyerData.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-tinte px-7 text-base font-semibold transition-colors hover:border-elbinsel hover:bg-elbinsel-soft"
                    >
                        <Download aria-hidden="true" className="h-4 w-4"/>
                        {flyerData.label} (PDF, 8 MB)
                    </a>
                </div>
            </section>
        </PageTransition>
    );
}
