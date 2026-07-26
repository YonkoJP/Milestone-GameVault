import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Game } from '../../models/game';
import { GameService } from '../../services/game.service';

@Component({ selector: 'app-game-details', standalone: true, imports: [CommonModule, RouterLink], templateUrl: './game-details.component.html' })
export class GameDetailsComponent implements OnInit {
  game?: Game;
  loading = true;
  errorMessage = '';
  constructor(private readonly route: ActivatedRoute, private readonly router: Router, private readonly gameService: GameService) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isInteger(id) || id <= 0) { this.errorMessage = 'Invalid game ID.'; this.loading = false; return; }
    this.gameService.getGame(id).subscribe({ next: game => { this.game = game; this.loading = false; }, error: error => { this.errorMessage = error.error?.message ?? 'Unable to load the game.'; this.loading = false; } });
  }
  deleteGame(): void {
    if (!this.game?.game_id || !confirm(`Delete “${this.game.title}”? This cannot be undone.`)) return;
    this.gameService.deleteGame(this.game.game_id).subscribe({ next: () => this.router.navigate(['/games']), error: error => this.errorMessage = error.error?.message ?? 'Unable to delete the game.' });
  }
}
