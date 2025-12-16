export interface Character {
    _id: string;
    name: string;
}

export interface Quote {
    _id: string;
    dialog: string;
    movie: string;
    character: string;
}

export interface Movie {
    _id: string;
    name: string;
}

export interface QuoteWithDetails {
    dialog: string;
    characterName: string;
    movieName: string;
}