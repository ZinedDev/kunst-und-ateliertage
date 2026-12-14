import type {ArtistCardEntry} from "./ArtistCard.tsx";

interface ArtistCardDetailsProps {
    artist: ArtistCardEntry;
}

// Zeigt Website und Social-Media-Links. E-Mail-Adressen werden bewusst nicht veröffentlicht.
export default function ArtistCardDetails({artist}: ArtistCardDetailsProps) {
    const name = artist.artist || artist.name || "";

    return (
        <>
            <p className="w-full truncate text-center text-sm font-bold text-tinte">{name}</p>
            <ul className="flex flex-col items-center gap-1 text-sm w-full">
                {artist.website && (
                    <li>
                        <a
                            href={artist.website.startsWith("http") ? artist.website : `https://${artist.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-elbe hover:underline break-all"
                        >
                            {artist.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                        </a>
                    </li>
                )}
                {artist.socialMedia?.map(sm => {
                    const handle = sm.replace(/^@/, "");
                    const href = sm.startsWith("http") ? sm : `https://instagram.com/${handle}`;
                    return (
                        <li key={sm}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-elbe hover:underline break-all"
                            >
                                {sm}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
