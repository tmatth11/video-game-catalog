import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { GameForm } from './game-form/game-form';

export const routes: Routes = [
    {
        path: '',
        component: HomePage
    },
    {
        path: 'add-game',
        component: GameForm
    },
    {
        path: 'edit-game/:id',
        component: GameForm
    }
];
