import {useId, useState} from "react";
import {motion} from "motion/react";
import {Calendar, MapPin, Menu, User, X} from "lucide-react";
import type {ProgramEntry} from "../../../data/EventData.ts";
import {getCategoryBadgeStyle} from "../../../data/EventData.ts";

function formatDate(isoDate: string): string {
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const date = new Date(year, month, day);
    const days = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
    const dayName = days[date.getDay()];
    const pad = (n: number) => n.toString().padStart(2, "0");
    return `${dayName}, ${pad(day)}.${pad(month + 1)}.`;
}

function formatTimeRange(time: { startTime: string; endTime?: string }): string {
    if (time.endTime) {
        return `${time.startTime} – ${time.endTime} Uhr`;
    }
    return `${time.startTime} Uhr`;
}


export interface EventCardProps {
    event: ProgramEntry;
}

export default function EventCard({event}: EventCardProps) {
    const [isRevealed, setIsRevealed] = useState(false);
    const detailsId = useId();
    const isCardRevealed = isRevealed;

    const handleDetailsClick = () => {
        setIsRevealed((prev) => !prev);
    };

    return (
        <motion.div
            layout
            transition={{layout: {duration: 0.2, type: "tween", ease: "easeInOut"}}}
            className="break-inside-avoid mb-4"
        >
            <div
                className={`relative flex flex-col items-start px-4 py-3 border-2 rounded-xl group text-left h-auto min-h-26 justify-between hover:scale-[1.02] hover:shadow-lg transition-[transform,border-color,box-shadow] duration-200 hover:border-blue-700 ${
                    isRevealed
                        ? "border-orange-400 shadow-lg scale-[1.02] "
                        : getCategoryBadgeStyle(event.category)
                }`}
            >
                <button
                    type="button"
                    onClick={handleDetailsClick}
                    aria-label={isRevealed ? `Details zu ${event.what} schließen` : `Details zu ${event.what} öffnen`}
                    aria-expanded={isRevealed}
                    aria-controls={detailsId}
                    className="absolute right-1.5 top-1.5 z-10 inline-flex h-6 w-6 items-center justify-center rounded border border-zinc-800/20 bg-transparent text-zinc cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400/50 focus-visible:ring-offset-1 [-webkit-tap-highlight-color:transparent]"
                >
                    {isRevealed ? <X size={14} className="opacity-70"/> : <Menu size={12} className="opacity-70"/>}
                </button>

                {/* Topic */}
                <h3 title={event.what}
                    className="w-full pr-5 truncate text-lg font-bold text-zinc-900 group-hover:text-blue-700 transition-colors leading-snug">
                    {event.what}
                </h3>

                {/* Details */}
                <div className="flex flex-col gap-2.5 pt-2 text-xs text-zinc-600">

                    {/* Artist */}
                    <div className="flex items-center gap-1.5 text-sm font-medium text-zinc-600">
                        <User className="w-4 h-4 text-zinc-400 shrink-0"/>
                        <span>{event.who}</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-start gap-1.5">
                        <div
                            aria-hidden={isCardRevealed}
                            inert={isCardRevealed}
                            className="flex items-start gap-1.5 text-left text-zinc-600"
                        >
                            <MapPin aria-hidden="true" className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5"/>
                            <div>
                                <span className="font-semibold text-zinc-800">{event.where.venue}</span>
                                {event.where.room && <span className="text-zinc-500"> ({event.where.room})</span>}
                                <div className="text-zinc-500">{event.where.address}, {event.where.neighborhood}</div>
                            </div>
                        </div>
                    </div>

                    {/* Schedule / Times */}
                    <div className="flex items-start gap-1.5">
                        <Calendar className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5"/>
                        <div className="flex flex-col gap-1 w-full">
                            {event.occurrences.map((occ, idx) => (
                                <div key={idx} className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                    <span className="font-semibold text-zinc-700">{formatDate(occ.date)}</span>
                                    {occ.times.length > 0 ? (
                                        occ.times.map((t, tIdx) => (
                                            <span key={tIdx}
                                                  className="bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-700 font-medium">
                                                {formatTimeRange(t)}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-zinc-400 italic">ganztägig / laufend</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Event Description */}
                <motion.div
                    id={detailsId}
                    initial={{opacity: 0}}
                    animate={{opacity: isCardRevealed ? 1 : 0}}
                    aria-hidden={!isCardRevealed}
                    inert={!isCardRevealed}
                    className={`absolute inset-0 flex rounded-xl bg-white text-xs text-zinc-700 ${
                        isCardRevealed ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                >
                    <div className="flex max-h-full w-full flex-col gap-1 overflow-y-auto py-3 pl-3 pr-14">

                        <div className="grid gap-1.5 text-xs text-zinc-600">

                            <p className="font-bold text-center mb-1">{event.what}</p>

                            {event.age && (
                                <div>
                                    <span className="font-semibold text-zinc-800">Alter: </span>
                                    {event.age}
                                </div>
                            )}
                            {event.price && (
                                <div>
                                    <span className="font-semibold text-zinc-800">Preis: </span>
                                    {event.price}
                                </div>
                            )}
                            {event.registration && (
                                <div>
                                    <span className="font-semibold text-zinc-800">Anmeldung: </span>
                                    {event.registration}
                                </div>
                            )}
                            {event.accessibility && (
                                <div>
                                    <span className="font-semibold text-zinc-800">Barrierefreiheit: </span>
                                    {event.accessibility}
                                </div>
                            )}

                            <p>{event.description}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
