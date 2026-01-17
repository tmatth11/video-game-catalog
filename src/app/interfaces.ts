export enum PlayStatus {
    WillPlay,
    Playing,
    Played
}

export interface VideoGame {
    id: number;
    title: string;
    platform: string;
    price: number;
    status: PlayStatus
}

export interface CreateVideoGame {
    title: string;
    platform: string;
    price: number;
    status: PlayStatus
}

export interface Environment {
    production: boolean;
    baseUrl: string;
}

export interface GameListText {
    title: string;
    subtitle: string;
}

export interface GameChange {
    id: number,
    status: string;
}
