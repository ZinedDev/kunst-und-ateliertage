export interface HeaderData {
    tagline: string;
    title: string;
    description: string;
}

export interface ArtistEntry {
    artist: string;
    art: string[];
    area: string;

    email?: string;
    socialMedia?: string[];
    website?: string;
}


export interface NeighborhoodData {
    name: string;
    locations: {
        name: string;
        adresse?: string | null;
        lat?: number | null;
        lng?: number | null;
        artists: ArtistEntry[];
    }[];
}