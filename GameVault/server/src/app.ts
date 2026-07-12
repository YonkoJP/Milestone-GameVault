import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/database';
import gameRoutes from './routes/game.routes';


dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/games', gameRoutes);

app.get('/', (_req: Request, res: Response): void => {
  res.status(200).json({
    message: 'GameVault REST API is running'
  });
});

app.get('/api/database-test', async (_req: Request, res: Response): Promise<void> => {
  try {
    const [rows] = await pool.query('SELECT 1 AS connected');

    res.status(200).json({
      message: 'Database connection successful',
      result: rows
    });
  } catch (error) {
    console.error('Database connection failed:', error);

    res.status(500).json({
      message: 'Database connection failed'
    });
  }
});

app.listen(port, (): void => {
  console.log(`GameVault API running at http://localhost:${port}`);
});
