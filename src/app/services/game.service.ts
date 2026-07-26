import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Game } from '../models/game';

@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly apiUrl = 'http://localhost:3000/api/games';

  constructor(private readonly http: HttpClient) {}

  getGames(filters?: { title?: string; platform?: string; genre?: string }): Observable<Game[]> {
    let params = new HttpParams();
    if (filters?.title) params = params.set('title', filters.title);
    if (filters?.platform) params = params.set('platform', filters.platform);
    if (filters?.genre) params = params.set('genre', filters.genre);
    return this.http.get<Game[]>(this.apiUrl, { params });
  }

  getGame(id: number): Observable<Game> {
    return this.http.get<Game>(`${this.apiUrl}/${id}`);
  }

  createGame(game: Game): Observable<Game> {
    return this.http.post<Game>(this.apiUrl, game);
  }

  updateGame(id: number, game: Game): Observable<Game> {
    return this.http.put<Game>(`${this.apiUrl}/${id}`, game);
  }

  deleteGame(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
