import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { router as loans } from './loans.routes.js';
import { ping } from './db.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', async (_req, res) => {
  try {
    await ping();
    res.json({ status: 'ok' });
  } catch (e) {
    res.status(500).json({ status: 'down' });
  }
});

app.use('/', loans);

app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err);
  res.status(500).json({ error: 'INTERNAL_ERROR', message: 'Unexpected error' });
});

const PORT = Number(process.env.PORT || 8082);
app.listen(PORT, () => {
  console.log(`Loans service listening on port ${PORT}`);
});
