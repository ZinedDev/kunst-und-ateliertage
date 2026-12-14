import {motion} from "motion/react";

interface HeaderProps {
    tagline?: string | null;
    title?: string | null;
}

export default function Header({tagline, title}: HeaderProps) {
    return (
        <header className="mt-12 w-full max-w-5xl flex flex-col items-center text-center max-sm:mt-8">
            {tagline && (
                <motion.p
                    className="text-lg font-semibold text-elbinsel-text max-sm:text-base"
                    initial={{opacity: 0, y: 8}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.25}}
                >
                    {tagline}
                </motion.p>
            )}
            {title && (
                <motion.h1
                    className="mt-1 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl [font-variation-settings:'opsz'_96]"
                    initial={{opacity: 0, y: 12}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.35, delay: 0.05}}
                >
                    {title}
                </motion.h1>
            )}
        </header>
    );
}
