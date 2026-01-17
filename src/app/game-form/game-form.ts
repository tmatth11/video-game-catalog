import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PlayStatus, CreateVideoGame } from '../interfaces';
import { VideoGameService } from '../api/video-game-service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-game-form',
    imports: [ReactiveFormsModule],
    templateUrl: './game-form.html',
    styleUrl: './game-form.css',
})
export class GameForm {
    videoGameService = inject(VideoGameService);
    private router = inject(Router);

    PlayStatus = PlayStatus;
    id = input<number>();
    canEdit = computed(() => !!this.id());
    playStatusOptions = Object.values(PlayStatus)
        .filter(value => typeof value === 'number') as PlayStatus[];
    placeholderMessage = signal<string>('');

    gameForm = new FormGroup({
        title: new FormControl('', Validators.required),
        platform: new FormControl('', Validators.required),
        price: new FormControl(0, Validators.required),
        status: new FormControl(PlayStatus.WillPlay, Validators.required)
    });

    constructor() {
        effect(() => {
            if (this.canEdit()) {
                this.placeholderMessage.set('Loading...');

                this.videoGameService.getVideoGame(this.id()!).subscribe({
                    next: videoGame => {
                        this.placeholderMessage.set('');

                        this.gameForm.patchValue({
                            title: videoGame.title,
                            platform: videoGame.platform,
                            price: videoGame.price,
                            status: videoGame.status
                        });
                    },
                    error: error => {
                        this.placeholderMessage.set(error.message);
                    }
                });
            }
        });
    }

    handleSubmit() {
        const newVideoGame: CreateVideoGame = {
            title: this.gameForm.value.title!,
            platform: this.gameForm.value.platform!,
            price: this.gameForm.value.price!,
            status: this.gameForm.value.status!
        };

        if (this.canEdit()) {
            this.videoGameService.updateVideoGame(this.id()!, newVideoGame).subscribe({
                next: () => {
                    this.router.navigate(['/']);
                },
                error: error => {
                    this.placeholderMessage.set(error.message);
                    setTimeout(() => {
                        this.placeholderMessage.set('');
                    }, 3000);
                }
            });
        }
        else {
            this.videoGameService.createVideoGame(newVideoGame).subscribe({
                next: () => {
                    this.router.navigate(['/']);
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
}
