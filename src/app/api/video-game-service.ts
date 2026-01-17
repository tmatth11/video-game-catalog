import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, Observable, throwError } from 'rxjs';
import { CreateVideoGame, VideoGame } from '../interfaces';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class VideoGameService {
    private http = inject(HttpClient);
    private baseUrl = environment.baseUrl;

    getVideoGames(): Observable<VideoGame[]> {
        return this.http.get<VideoGame[]>(`${this.baseUrl}/videogames`).pipe(
            catchError(this.handleError)
        );
    }

    deleteVideoGame(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/videogames/${id}`).pipe(
            catchError(this.handleError)
        );
    }

    getVideoGame(id: number): Observable<VideoGame> {
        return this.http.get<VideoGame>(`${this.baseUrl}/videogames/${id}`).pipe(
            catchError(this.handleError)
        );
    }

    createVideoGame(videoGame: CreateVideoGame): Observable<VideoGame> {
        return this.http.post<VideoGame>(`${this.baseUrl}/videogames`, videoGame).pipe(
            catchError(this.handleError)
        );
    }

    updateVideoGame(id:number, videoGame: CreateVideoGame): Observable<VideoGame> {
        return this.http.put<VideoGame>(`${this.baseUrl}/videogames/${id}`, videoGame).pipe(
            catchError(this.handleError)
        );
    }

    private handleError(error: HttpErrorResponse) {
        if (error.status === 0) {
            return throwError(() => ({
                type: 'NETWORK',
                message: 'Error: Network error. Check your connection.',
            }));
        }
        else if (error.status == 404) {
            return throwError(() => ({
                type: 'NOT_FOUND',
                message: 'Error: Video Game not found.'
            }));
        }

        return throwError(() => ({
            type: 'UNKNOWN',
            message: 'Error: Something went wrong',
        }));
    }
}
