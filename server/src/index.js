import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import apiRouter from './routes/api.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    service: 'SafeNet API',
    docs: 'Endpoints: /api/health, /api/scan, /api/realtime, /api/score, /api/history',
    frontend: 'http://localhost:5173',
  });
});

app.use('/api', apiRouter);

await connectDB();

app.listen(PORT, () => {
  console.log(`SafeNet API running on http://localhost:${PORT}`);
});
