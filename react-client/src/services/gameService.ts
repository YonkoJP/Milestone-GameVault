import type { Game } from '../models/Game';

const API_URL = 'http://localhost:3000/api/games';

export async function getGames(): Promise<Game[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Unable to retrieve games');
  }

  return response.json();
}

export async function getGame(id: number): Promise<Game> {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error('Unable to retrieve game');
  }

  return response.json();
}

export async function createGame(game: Game): Promise<Game> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(game)
  });

  if (!response.ok) {
    throw new Error('Unable to create game');
  }

  return response.json();
}

export async function updateGame(id: number, game: Game): Promise<Game> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(game)
  });

  if (!response.ok) {
    throw new Error('Unable to update game');
  }

  return response.json();
}

export async function deleteGame(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error('Unable to delete game');
  }
}
