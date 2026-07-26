import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Game } from '../../models/game';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './game-list.component.html'
})
export class GameListComponent implements OnInit {
  games: Game[] = [];
  titleFilter = '';
  platformFilter = '';
  genreFilter = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private readonly gameService: GameService) {}

  ngOnInit(): void { this.loadGames(); }

  loadGames(): void {
    this.loading = true;
    this.errorMessage = '';
    this.gameService.getGames({
      title: this.titleFilter.trim(),
      platform: this.platformFilter.trim(),
      genre: this.genreFilter.trim()
    }).subscribe({
      next: games => { this.games = games; this.loading = false; },
      error: error => {
        this.errorMessage = error.error?.message ?? 'Unable to load games. Confirm the API is running.';
        this.loading = false;
      }
    });
  }

  clearFilters(): void {
    this.titleFilter = '';
    this.platformFilter = '';
    this.genreFilter = '';
    this.loadGames();
  }

  deleteGame(game: Game): void {
    if (!game.game_id || !confirm(`Delete “${game.title}”? This cannot be undone.`)) return;
    this.errorMessage = '';
    this.successMessage = '';
    this.gameService.deleteGame(game.game_id).subscribe({
      next: response => {
        this.successMessage = response.message;
        this.games = this.games.filter(item => item.game_id !== game.game_id);
      },
      error: error => this.errorMessage = error.error?.message ?? 'Unable to delete the game.'
    });
  }
}
