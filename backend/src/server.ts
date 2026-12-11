import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { pool } from './db/pool';

const app = express();
const port = Number(process.env.PORT || 4000);
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? true }));
app.use(express.json({ limit: '64kb' }));

app.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch {
    res.status(503).json({ status: 'unavailable', database: 'disconnected' });
  }
});

app.get('/api/stores', async (req, res) => {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  const radiusKm = Math.min(Math.max(Number(req.query.radiusKm) || 3.5, 0.5), 25);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return res.status(400).json({ error: 'Valid lat and lng query parameters are required.' });
  }
  try {
    const result = await pool.query(
      `SELECT id, name, address, phone, latitude, longitude,
        (6371 * acos(LEAST(1, GREATEST(-1,
          cos(radians($1)) * cos(radians(latitude)) *
          cos(radians(longitude) - radians($2)) +
          sin(radians($1)) * sin(radians(latitude))
        )))) AS distance_km
       FROM stores
       WHERE status = 'approved' AND latitude IS NOT NULL AND longitude IS NOT NULL
       HAVING (6371 * acos(LEAST(1, GREATEST(-1,
          cos(radians($1)) * cos(radians(latitude)) *
          cos(radians(longitude) - radians($2)) +
          sin(radians($1)) * sin(radians(latitude))
       )))) <= $3
       ORDER BY distance_km ASC
       LIMIT 50`,
      [lat, lng, radiusKm],
    );
    res.json({ radiusKm, stores: result.rows });
  } catch (error) {
    console.error('Store discovery failed', error);
    res.status(500).json({ error: 'Unable to find stores right now.' });
  }
});

app.listen(port, () => console.log(`Kirana Neighbours API listening on port ${port}`));
