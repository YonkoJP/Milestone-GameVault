export interface Game {
  game_id?: number;
  title: string;
  platform: string;
  genre: string;
  release_year?: number | null;
  purchase_date?: string | null;
  user_rating?: number | null;
  completed: boolean;
  notes?: string | null;
  created_at?: string;
  updated_at?: string;
}
