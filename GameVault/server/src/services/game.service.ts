import { ResultSetHeader, RowDataPacket } from 'mysql2';
import pool from '../config/database';
import { Game } from '../models/game.model';

interface GameRow extends RowDataPacket, Game {}

export class GameService {
  public static async findAll(
    title?: string,
    platform?: string,
    genre?: string
  ): Promise<Game[]> {
    let sql = `
      SELECT
        game_id,
        title,
        platform,
        genre,
        release_year,
        purchase_date,
        user_rating,
        completed,
        notes,
        created_at,
        updated_at
      FROM games
      WHERE 1 = 1
    `;

    const values: string[] = [];

    if (title) {
      sql += ' AND title LIKE ?';
      values.push(`%${title}%`);
    }

    if (platform) {
      sql += ' AND platform = ?';
      values.push(platform);
    }

    if (genre) {
      sql += ' AND genre = ?';
      values.push(genre);
    }

    sql += ' ORDER BY title ASC';

    const [rows] = await pool.execute<GameRow[]>(sql, values);

    return rows;
  }

  public static async findById(gameId: number): Promise<Game | null> {
    const sql = `
      SELECT
        game_id,
        title,
        platform,
        genre,
        release_year,
        purchase_date,
        user_rating,
        completed,
        notes,
        created_at,
        updated_at
      FROM games
      WHERE game_id = ?
    `;

    const [rows] = await pool.execute<GameRow[]>(sql, [gameId]);

    return rows.length > 0 ? rows[0] : null;
  }

  public static async create(game: Game): Promise<Game | null> {
    const sql = `
      INSERT INTO games (
        title,
        platform,
        genre,
        release_year,
        purchase_date,
        user_rating,
        completed,
        notes
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      game.title,
      game.platform,
      game.genre,
      game.release_year ?? null,
      game.purchase_date ?? null,
      game.user_rating ?? null,
      game.completed,
      game.notes ?? null
    ];

    const [result] = await pool.execute<ResultSetHeader>(sql, values);

    return this.findById(result.insertId);
  }

  public static async update(
    gameId: number,
    game: Game
  ): Promise<Game | null> {
    const sql = `
      UPDATE games
      SET
        title = ?,
        platform = ?,
        genre = ?,
        release_year = ?,
        purchase_date = ?,
        user_rating = ?,
        completed = ?,
        notes = ?
      WHERE game_id = ?
    `;

    const values = [
      game.title,
      game.platform,
      game.genre,
      game.release_year ?? null,
      game.purchase_date ?? null,
      game.user_rating ?? null,
      game.completed,
      game.notes ?? null,
      gameId
    ];

    const [result] = await pool.execute<ResultSetHeader>(sql, values);

    if (result.affectedRows === 0) {
      return null;
    }

    return this.findById(gameId);
  }

  public static async delete(gameId: number): Promise<boolean> {
    const sql = 'DELETE FROM games WHERE game_id = ?';

    const [result] = await pool.execute<ResultSetHeader>(sql, [gameId]);

    return result.affectedRows > 0;
  }
}
