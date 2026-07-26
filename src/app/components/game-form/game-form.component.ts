import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { Game } from '../../models/game';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-game-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './game-form.component.html'
})
export class GameFormComponent implements OnInit {
  gameId?: number;
  isEditMode = false;
  loading = false;
  submitting = false;
  errorMessage = '';
  currentYear = new Date().getFullYear();

  gameForm: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly gameService: GameService
  ) {
    this.gameForm = this.fb.group({
      title: [
        '',
        [
          Validators.required,
          Validators.maxLength(100)
        ]
      ],
      platform: [
        '',
        [
          Validators.required,
          Validators.maxLength(50)
        ]
      ],
      genre: [
        '',
        [
          Validators.required,
          Validators.maxLength(50)
        ]
      ],
      release_year: [
        null as number | null,
        [
          Validators.min(1950),
          Validators.max(2100)
        ]
      ],
      purchase_date: [''],
      user_rating: [
        null as number | null,
        [
          Validators.min(0),
          Validators.max(10)
        ]
      ],
      completed: [false],
      notes: ['']
    });
  }

  ngOnInit(): void {
    const idValue = this.route.snapshot.paramMap.get('id');

    if (idValue === null) {
      return;
    }

    const id = Number(idValue);

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid game ID.';
      return;
    }

    this.gameId = id;
    this.isEditMode = true;
    this.loadGame(id);
  }

  loadGame(id: number): void {
    this.loading = true;
    this.errorMessage = '';

    this.gameService.getGame(id).subscribe({
      next: (game) => {
        this.gameForm.patchValue({
          title: game.title,
          platform: game.platform,
          genre: game.genre,
          release_year: game.release_year,
          purchase_date: game.purchase_date
            ? game.purchase_date.substring(0, 10)
            : '',
          user_rating: game.user_rating,
          completed: Boolean(game.completed),
          notes: game.notes ?? ''
        });

        this.loading = false;
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message ?? 'Unable to load the game.';

        this.loading = false;
      }
    });
  }

  submit(): void {
    this.gameForm.markAllAsTouched();

    if (this.gameForm.invalid) {
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    const value = this.gameForm.getRawValue();

    const game: Game = {
      title: String(value.title ?? '').trim(),
      platform: String(value.platform ?? '').trim(),
      genre: String(value.genre ?? '').trim(),

      release_year:
        value.release_year === null ||
        value.release_year === undefined ||
        value.release_year === ''
          ? null
          : Number(value.release_year),

      purchase_date:
        value.purchase_date || null,

      user_rating:
        value.user_rating === null ||
        value.user_rating === undefined ||
        value.user_rating === ''
          ? null
          : Number(value.user_rating),

      completed: Boolean(value.completed),

      notes:
        String(value.notes ?? '').trim() || null
    };

    const request =
      this.isEditMode && this.gameId
        ? this.gameService.updateGame(this.gameId, game)
        : this.gameService.createGame(game);

    request.subscribe({
      next: (savedGame) => {
        this.router.navigate([
          '/games',
          savedGame.game_id
        ]);
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message ?? 'Unable to save the game.';

        this.submitting = false;
      }
    });
  }

  hasError(
    controlName: string,
    errorName: string
  ): boolean {
    const control = this.gameForm.get(controlName);

    return Boolean(
      control?.touched &&
      control.hasError(errorName)
    );
  }
}
