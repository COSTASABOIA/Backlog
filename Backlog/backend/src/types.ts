export interface Game {
    id?: number;
    title: string;
    platform: string;
    genre: string;
    release_date: Date;
    status:'jogando'|'completo'|'backlog'|'droped'
} 