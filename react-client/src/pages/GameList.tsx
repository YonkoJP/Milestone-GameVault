import { useEffect, useState } from 'react';
import { Link } from 'react-router';

import type { Game } from '../models/Game';
import { deleteGame, getGames } from '../services/gameService';

function GameList() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadGames() {
    try {
      setLoading(true);
      setError('');

      const data = await getGames();
      setGames(data);
    } catch {
      setError('Unable to retrieve games.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGames();
  }, []);

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this game?'
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteGame(id);
      await loadGames();
    } catch {
      setError('Unable to delete game.');
    }
  }

  if (loading) {
    return (
      <div className="alert alert-info">
        Loading games...
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1>Game Collection</h1>

          <p className="text-body-secondary">
            Manage your personal video game collection.
          </p>
        </div>

        <Link
          className="btn btn-primary"
          to="/games/new"
        >
          Add Game
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {games.length === 0 ? (
        <div className="alert alert-info">
          No games found.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead>
              <tr>
                <th>Title</th>
                <th>Platform</th>
                <th>Genre</th>
                <th>Year</th>
                <th>Rating</th>
                <th>Completed</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {games.map((game) => (
                <tr key={game.game_id}>
                  <td>{game.title}</td>
                  <td>{game.platform}</td>
                  <td>{game.genre}</td>
                  <td>{game.release_year ?? '-'}</td>
                  <td>{game.user_rating ?? '-'}</td>
                  <td>
                    {Boolean(game.completed) ? 'Yes' : 'No'}
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <Link
                        className="btn btn-sm btn-outline-primary"
                        to={`/games/${game.game_id}`}
                      >
                        View
                      </Link>

                      <Link
                        className="btn btn-sm btn-outline-secondary"
                        to={`/games/${game.game_id}/edit`}
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() =>
                          game.game_id &&
                          handleDelete(game.game_id)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default GameList;
