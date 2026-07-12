import { Request, Response } from 'express';
import { GameService } from '../services/game.service';
import { Game } from '../models/game.model';

export class GameController {
  public static async getAllGames(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const title =
        typeof req.query.title === 'string' ? req.query.title : undefined;

      const platform =
        typeof req.query.platform === 'string'
          ? req.query.platform
          : undefined;

      const genre =
        typeof req.query.genre === 'string' ? req.query.genre : undefined;

      const games = await GameService.findAll(title, platform, genre);

      res.status(200).json(games);
    } catch (error) {
      console.error('Error retrieving games:', error);

      res.status(500).json({
        message: 'Unable to retrieve games'
      });
    }
  }

  public static async getGameById(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const gameId = Number(req.params.id);

      if (!Number.isInteger(gameId) || gameId <= 0) {
        res.status(400).json({
          message: 'Game ID must be a positive integer'
        });
        return;
      }

      const game = await GameService.findById(gameId);

      if (!game) {
        res.status(404).json({
          message: 'Game not found'
        });
        return;
      }

      res.status(200).json(game);
    } catch (error) {
      console.error('Error retrieving game:', error);

      res.status(500).json({
        message: 'Unable to retrieve the game'
      });
    }
  }

  public static async createGame(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const game = req.body as Game;

      const validationMessage = GameController.validateGame(game);

      if (validationMessage) {
        res.status(400).json({
          message: validationMessage
        });
        return;
      }

      const createdGame = await GameService.create(game);

      res.status(201).json(createdGame);
    } catch (error) {
      console.error('Error creating game:', error);

      res.status(500).json({
        message: 'Unable to create the game'
      });
    }
  }

  public static async updateGame(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const gameId = Number(req.params.id);

      if (!Number.isInteger(gameId) || gameId <= 0) {
        res.status(400).json({
          message: 'Game ID must be a positive integer'
        });
        return;
      }

      const game = req.body as Game;
      const validationMessage = GameController.validateGame(game);

      if (validationMessage) {
        res.status(400).json({
          message: validationMessage
        });
        return;
      }

      const updatedGame = await GameService.update(gameId, game);

      if (!updatedGame) {
        res.status(404).json({
          message: 'Game not found'
        });
        return;
      }

      res.status(200).json(updatedGame);
    } catch (error) {
      console.error('Error updating game:', error);

      res.status(500).json({
        message: 'Unable to update the game'
      });
    }
  }

  public static async deleteGame(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const gameId = Number(req.params.id);

      if (!Number.isInteger(gameId) || gameId <= 0) {
        res.status(400).json({
          message: 'Game ID must be a positive integer'
        });
        return;
      }

      const deleted = await GameService.delete(gameId);

      if (!deleted) {
        res.status(404).json({
          message: 'Game not found'
        });
        return;
      }

      res.status(200).json({
        message: 'Game deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting game:', error);

      res.status(500).json({
        message: 'Unable to delete the game'
      });
    }
  }

  private static validateGame(game: Game): string | null {
    if (!game || typeof game !== 'object') {
      return 'A game request body is required';
    }

    if (!game.title || game.title.trim() === '') {
      return 'Title is required';
    }

    if (!game.platform || game.platform.trim() === '') {
      return 'Platform is required';
    }

    if (!game.genre || game.genre.trim() === '') {
      return 'Genre is required';
    }

    if (
      game.release_year !== undefined &&
      game.release_year !== null &&
      (!Number.isInteger(game.release_year) ||
        game.release_year < 1950 ||
        game.release_year > 2100)
    ) {
      return 'Release year must be a whole number between 1950 and 2100';
    }

    if (
      game.user_rating !== undefined &&
      game.user_rating !== null &&
      (typeof game.user_rating !== 'number' ||
        game.user_rating < 0 ||
        game.user_rating > 10)
    ) {
      return 'User rating must be between 0 and 10';
    }

    if (typeof game.completed !== 'boolean') {
      return 'Completed must be true or false';
    }

    return null;
  }
}
