import { Component, effect, inject, signal } from '@angular/core';
import { VideoGameService } from '../api/video-game-service';
import { GameChange, GameListText, PlayStatus, VideoGame } from '../interfaces';
import { GameList } from "../game-list/game-list";

@Component({
    selector: 'app-home-page',
    imports: [GameList],
    templateUrl: './home-page.html',
    styleUrl: './home-page.css'
})
export class HomePage {
    videoGameService = inject(VideoGameService);

    willPlayGames = signal<VideoGame[]>([]);
    playingGames = signal<VideoGame[]>([]);
    playedGames = signal<VideoGame[]>([]);

    placeholderMessage = signal<string>('');

    willPlayText: GameListText = {
        title: 'Will Play',
        subtitle: 'These are games that you will play.'
    };
    playingText: GameListText = {
        title: 'Playing',
        subtitle: 'These are games that you are playing.'
    };
    playedText: GameListText = {
        title: 'Played',
        subtitle: 'These are games that you have played.'
    };

    constructor() {
        effect(() => {
            this.placeholderMessage.set('Loading...');

            this.videoGameService.getVideoGames().subscribe({
                next: videoGames => {
                    this.placeholderMessage.set('');
                    this.willPlayGames.set(videoGames.filter((videoGame) => videoGame.status == PlayStatus.WillPlay));
                    this.playingGames.set(videoGames.filter((videoGame) => videoGame.status == PlayStatus.Playing));
                    this.playedGames.set(videoGames.filter((videoGame) => videoGame.status == PlayStatus.Played));
                },
                error: error => {
                    this.placeholderMessage.set(error.message);
                }
            });
        });
    }

    deleteVideoGame(gameChange: GameChange) {
        this.videoGameService.deleteVideoGame(gameChange.id).subscribe({
            next: () => {
                this.placeholderMessage.set('');
                if (gameChange.status == this.willPlayText.title) {
                    this.willPlayGames.update(games =>
                        games.filter(videoGame => videoGame.id !== gameChange.id)
                    );
                }
                else if (gameChange.status == this.playingText.title) {
                    this.playingGames.update(games =>
                        games.filter(videoGame => videoGame.id !== gameChange.id)
                    );
                }
                if (gameChange.status == this.playedText.title) {
                    this.playedGames.update(games =>
                        games.filter(videoGame => videoGame.id !== gameChange.id)
                    );
                }
            },
            error: error => {
                this.placeholderMessage.set(error.message);
                setTimeout(() => {
                    this.placeholderMessage.set('');
                }, 3000);
            }
        });
    }
}
