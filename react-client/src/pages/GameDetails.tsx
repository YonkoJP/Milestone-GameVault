import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';

import type { Game } from '../models/Game';
import { deleteGame, getGame } from '../services/gameService';

function GameDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadGame() {
      if (!id) {
        setError('Invalid game ID.');
        setLoading(false);
        return;
      }

      try {
        const data = await getGame(Number(id));
        setGame(data);
      } catch {
        setError('Unable to load game.');
      } finally {
        setLoading(false);
      }
    }

    loadGame();
  }, [id]);

  async function handleDelete() {
    if (!game?.game_id) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${game.title}?`
    );

    if (!confirmed) return;

    try {
      await deleteGame(game.game_id);
      navigate('/games');
    } catch {
      setError('Unable to delete game.');
    }
  }

  if (loading) {
    return (
      <div className="alert alert-info">
        Loading game...
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        {error}
      </div>
    );
  }

  if (!game) {
    return (
      <div className="alert alert-warning">
        Game not found.
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-4">Game Details</h1>

      <div className="card">
        <div className="card-body">
          <h2 className="card-title mb-4">
            {game.title}
          </h2>

          <p>
            <strong>Platform:</strong> {game.platform}
          </p>

          <p>
            <strong>Genre:</strong> {game.genre}
          </p>

          <p>
            <strong>Release Year:</strong>{' '}
            {game.release_year ?? 'N/A'}
          </p>

          <p>
            <strong>Purchase Date:</strong>{' '}
            {game.purchase_date
              ? new Date(game.purchase_date).toLocaleDateString()
              : 'N/A'}
          </p>

          <p>
            <strong>User Rating:</strong>{' '}
            {game.user_rating ?? 'N/A'}
          </p>

          <p>
            <strong>Completed:</strong>{' '}
            {Boolean(game.completed) ? 'Yes' : 'No'}
          </p>

          <p>
            <strong>Notes:</strong>{' '}
            {game.notes || 'None'}
          </p>

          <div className="mt-4 d-flex gap-2">
            <Link
              className="btn btn-primary"
              to={`/games/${game.game_id}/edit`}
            >
              Edit Game
            </Link>

            <button
              className="btn btn-danger"
              onClick={handleDelete}
            >
              Delete Game
            </button>

            <Link
              className="btn btn-secondary"
              to="/games"
            >
              Back to Games
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameDetails;
