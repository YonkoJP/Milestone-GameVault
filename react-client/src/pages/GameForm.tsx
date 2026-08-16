import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import type { Game } from '../models/Game';
import {
  createGame,
  getGame,
  updateGame
} from '../services/gameService';

function GameForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState<Game>({
    title: '',
    platform: '',
    genre: '',
    release_year: null,
    purchase_date: '',
    user_rating: null,
    completed: false,
    notes: ''
  });

  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      return;
    }

    async function loadGame() {
      try {
        const game = await getGame(Number(id));

        setFormData({
          ...game,
          purchase_date: game.purchase_date
            ? game.purchase_date.substring(0, 10)
            : ''
        });
      } catch {
        setError('Unable to load game.');
      } finally {
        setLoading(false);
      }
    }

    loadGame();
  }, [id]);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    const { name, value, type } = event.target;

    if (type === 'checkbox') {
      const target = event.target as HTMLInputElement;

      setFormData({
        ...formData,
        [name]: target.checked
      });

      return;
    }

    setFormData({
      ...formData,
      [name]: value
    });
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSaving(true);
    setError('');

    const game: Game = {
      ...formData,
      title: formData.title.trim(),
      platform: formData.platform.trim(),
      genre: formData.genre.trim(),
      release_year:
        formData.release_year === null ||
        formData.release_year === ''
          ? null
          : Number(formData.release_year),
      user_rating:
        formData.user_rating === null ||
        formData.user_rating === ''
          ? null
          : Number(formData.user_rating),
      purchase_date:
        formData.purchase_date || null,
      completed: Boolean(formData.completed),
      notes: formData.notes?.trim() || null
    };

    try {
      if (isEditMode && id) {
        await updateGame(Number(id), game);
      } else {
        await createGame(game);
      }

      navigate('/games');
    } catch {
      setError('Unable to save game.');
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="alert alert-info">
        Loading game...
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h1 className="mb-4">
          {isEditMode ? 'Edit Game' : 'Add Game'}
        </h1>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">
              Title
            </label>

            <input
              className="form-control"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              maxLength={100}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Platform
            </label>

            <input
              className="form-control"
              name="platform"
              value={formData.platform}
              onChange={handleChange}
              required
              maxLength={50}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Genre
            </label>

            <input
              className="form-control"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              required
              maxLength={50}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Release Year
            </label>

            <input
              type="number"
              className="form-control"
              name="release_year"
              value={formData.release_year ?? ''}
              onChange={handleChange}
              min="1950"
              max="2100"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Purchase Date
            </label>

            <input
              type="date"
              className="form-control"
              name="purchase_date"
              value={formData.purchase_date ?? ''}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              User Rating
            </label>

            <input
              type="number"
              step="0.1"
              min="0"
              max="10"
              className="form-control"
              name="user_rating"
              value={formData.user_rating ?? ''}
              onChange={handleChange}
            />
          </div>

          <div className="form-check mb-3">
            <input
              type="checkbox"
              className="form-check-input"
              id="completed"
              name="completed"
              checked={Boolean(formData.completed)}
              onChange={handleChange}
            />

            <label
              className="form-check-label"
              htmlFor="completed"
            >
              Completed
            </label>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Notes
            </label>

            <textarea
              className="form-control"
              rows={4}
              name="notes"
              value={formData.notes ?? ''}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary me-2"
            disabled={saving}
          >
            {saving
              ? 'Saving...'
              : isEditMode
                ? 'Update Game'
                : 'Add Game'}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/games')}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default GameForm;
