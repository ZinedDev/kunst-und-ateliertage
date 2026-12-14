import {useId, useState} from "react";
import {motion} from "motion/react";
import type {ArtistEntry} from "../../../data/Types.ts";
import {MapPin, Menu, X} from "lucide-react";
import ArtistCardDetails from "./ArtistCardDetails.tsx";

export type ArtistCardEntry = (ArtistEntry | { name: string; location: string; neighborhood: string }) & {
    name?: string;
    artist?: string;
    location?: string;
    area?: string;
    neighborhood?: string;
    art?: string[];
    socialMedia?: string[];
    website?: string;
};

export interface ArtistCardProps {
    artist: ArtistCardEntry;
}

export default function ArtistCard({artist}: ArtistCardProps) {
    const [isRevealed, setIsRevealed] = useState(false);
    const detailsId = useId();

    const name = artist.artist || artist.name || "";
    const location = artist.location || artist.area || "";
    const neighborhood = artist.neighborhood || "";
    const hasLinks = Boolean(artist.website) || Boolean(artist.socialMedia?.length);
    const isCardRevealed = hasLinks && isRevealed;

    const handleDetailsClick = () => {
        if (!hasLinks) return;
        setIsRevealed((prev) => !prev);
    };

    return (
        <motion.div
            layout
            transition={{
                layout: {duration: 0.2, type: "tween", ease: "easeInOut"}
            }}
        >
            <div

                className={`relative flex flex-col items-start px-4 py-3 bg-white border-2 rounded-xl group text-left w-full h-auto min-h-26 justify-between hover:scale-[1.02] hover:border-stone-400 hover:shadow-lg transition-[transform,border-color,box-shadow] duration-200  ${
                    isCardRevealed
                        ? "border-elbinsel shadow-lg scale-[1.02]"
                        : "border-zinc-100"
                }`}
            >
                <button
                    type="button"
                    onClick={handleDetailsClick}
                    disabled={!hasLinks}
                    title={hasLinks ? undefined : "Keine Links vorhanden"}
                    aria-label={!hasLinks
                        ? `Keine Links zu ${name} vorhanden`
                        : isRevealed ? `Links zu ${name} schließen` : `Links zu ${name} öffnen`}
                    aria-expanded={hasLinks ? isRevealed : undefined}
                    aria-controls={hasLinks ? detailsId : undefined}
                    className="absolute right-1.5 top-1.5 z-10 inline-flex h-6 w-6 items-center justify-center rounded border border-zinc-800/20 bg-transparent text-zinc cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400/50 focus-visible:ring-offset-1 [-webkit-tap-highlight-color:transparent]"
                >
                    {isRevealed ? <X size={14} className="opacity-70"/> : <Menu size={12} className="opacity-70"/>}
                </button>
                    <div className="flex flex-col items-center justify-center w-full">

                        {/* Artist Name */}
                        <span title={name}
                              className="border-b mx-3 mb-3 max-w-[calc(100%-2rem)] truncate text-lg font-bold text-zinc-900">
                            {name}
                        </span>

                        {/* Art */}
                        {artist.art && artist.art.length > 0 && (
                            <p className="mb-2 text-center text-sm text-tinte-leise">
                                {artist.art.join(", ")}
                            </p>
                        )}

                        {/* Artist Location */}
                        <div
                            className="flex items-center gap-0.5 text-[12px] text-zinc-500 uppercase tracking-wider font-medium">
                            <div
                                aria-hidden={isCardRevealed}
                                inert={isCardRevealed}
                                className="flex flex-row items-center gap-x-1 justify-center rounded text-zinc-700"
                            >
                                <div className="flex flex-col items-center justify-center">
                                    <MapPin aria-hidden="true" className="text-elbinsel w-3 h-3"/>
                                    <span>{location}</span>
                                    <span className="text-elbe font-bold">
                                {neighborhood}
                                </span>
                                </div>
                            </div>
                        </div>

                        {/* Artist Details Container */}
                        <motion.div
                            id={detailsId}
                            initial={{opacity: 0}}
                            animate={{opacity: isCardRevealed ? 1 : 0}}
                            viewport={{once: false}}
                            aria-hidden={!isCardRevealed}
                            inert={!isCardRevealed}
                            className={`absolute inset-0 flex flex-col items-center justify-center gap-y-2 rounded-xl bg-white px-12 py-3 overflow-y-auto ${
                                isCardRevealed ? "pointer-events-auto" : "pointer-events-none"
                            }`}
                        >
                            <ArtistCardDetails artist={artist}/>
                        </motion.div>
                    </div>
            </div>
        </motion.div>
    );
}
