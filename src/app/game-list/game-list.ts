import { Component, input, output } from '@angular/core';
import { GameChange, GameListText, VideoGame } from '../interfaces';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-game-list',
    imports: [RouterLink],
    templateUrl: './game-list.html',
    styleUrl: './game-list.css',
})
export class GameList {
    staticText = input<GameListText>({ title: '', subtitle: '' });
    games = input<VideoGame[]>([]);

    deleteVideoGameEvent = output<GameChange>();

    deleteVideoGame(id: number) {
        this.deleteVideoGameEvent.emit({
            id,
            status: this.staticText().title
        });
    }
}
