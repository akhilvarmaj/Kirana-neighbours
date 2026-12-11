import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { createHash, randomBytes } from 'node:crypto';
import rateLimit from 'express-rate-limit';
import { pool } from './db/pool';

declare global { namespace Express { interface Request { customerId?: string; } } }

const app = express();
const port = Number(process.env.PORT || 4000);
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? true }));
app.use(express.json({ limit: '16kb' }));

const registrationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many registration attempts. Please try again later.' },
});
const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

async function requireCustomer(req: Request, res: Response, next: NextFunction) {
  const match = (req.header('authorization') || '').match(/^Bearer ([A-Za-z0-9_-]{40,})$/);
  if (!match) return res.status(401).json({ error: 'A valid customer session is required.' });
  try {
    const result = await pool.query(
      'SELECT customer_id FROM customer_sessions WHERE token_hash = $1 AND expires_at > NOW() AND revoked_at IS NULL',
      [hashToken(match[1])],
    );
    if (!result.rowCount) return res.status(401).json({ error: 'Session expired or invalid. Register again when account recovery is available.' });
    req.customerId = result.rows[0].customer_id;
    next();
  } catch { return res.status(503).json({ error: 'Customer service is temporarily unavailable.' }); }
}

app.get('/health', async (_req, res) => {
  try { await pool.query('SELECT 1'); res.json({ status: 'ok', database: 'connected' }); }
  catch { res.status(503).json({ status: 'unavailable', database: 'disconnected' }); }
});

// A device session is not proof of phone ownership. SMS verification is deliberately deferred.
app.post('/api/customer/register', registrationLimiter, async (req, res) => {
  const fullName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const normalizedPhone = phone.replace(/[\s()-]/g, '');
  if (fullName.length < 2 || fullName.length > 80) return res.status(400).json({ error: 'Enter a name between 2 and 80 characters.' });
  if (!/^\+[1-9]\d{7,14}$/.test(normalizedPhone)) return res.status(400).json({ error: 'Enter a valid phone number with country code, for example +919876543210.' });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const customer = await client.query(
      'INSERT INTO customers (phone_e164, full_name) VALUES ($1, $2) ON CONFLICT (phone_e164) DO NOTHING RETURNING id, phone_e164, full_name, preferred_language, created_at',
      [normalizedPhone, fullName],
    );
    if (!customer.rowCount) {
      await client.query('ROLLBACK');
      return res.status(409).json({ error: 'This phone number is already registered. Phone-based recovery will be available after verification is added.' });
    }
    const sessionToken = randomBytes(32).toString('base64url');
    await client.query(
      "INSERT INTO customer_sessions (customer_id, token_hash, expires_at) VALUES ($1, $2, NOW() + INTERVAL '30 days')",
      [customer.rows[0].id, hashToken(sessionToken)],
    );
    await client.query('COMMIT');
    return res.status(201).json({
      customer: { ...customer.rows[0], phone_verified: false }, sessionToken, expiresInDays: 30,
      notice: 'Your phone number is saved but not verified. This session belongs to this app installation; it does not verify your identity.',
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Customer registration failed', error);
    return res.status(500).json({ error: 'Could not create your profile. Please try again.' });
  } finally { client.release(); }
});

app.get('/api/customer/me', requireCustomer, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, full_name, phone_e164, preferred_language, created_at, FALSE AS phone_verified FROM customers WHERE id = $1',
      [req.customerId],
    );
    if (!result.rowCount) return res.status(404).json({ error: 'Customer profile not found.' });
    return res.json({ customer: result.rows[0] });
  } catch { return res.status(503).json({ error: 'Could not load your profile.' }); }
});

app.post('/api/customer/logout', requireCustomer, async (req, res) => {
  const token = (req.header('authorization') || '').slice('Bearer '.length);
  try {
    await pool.query('UPDATE customer_sessions SET revoked_at = NOW() WHERE token_hash = $1 AND customer_id = $2', [hashToken(token), req.customerId]);
    return res.status(204).send();
  } catch { return res.status(503).json({ error: 'Could not end the session.' }); }
});

app.get('/api/stores', async (req, res) => {
  const lat = Number(req.query.lat), lng = Number(req.query.lng);
  const radiusKm = Math.min(Math.max(Number(req.query.radiusKm) || 3.5, 0.5), 25);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return res.status(400).json({ error: 'Valid lat and lng query parameters are required.' });
  try {
    const result = await pool.query(
      `SELECT id, name, address, phone, latitude, longitude, distance_km FROM (
        SELECT id, name, address, phone, latitude, longitude,
          (6371 * acos(LEAST(1, GREATEST(-1,
            cos(radians($1)) * cos(radians(latitude)) * cos(radians(longitude) - radians($2)) +
            sin(radians($1)) * sin(radians(latitude))
          )))) AS distance_km
        FROM stores WHERE status = 'approved' AND latitude IS NOT NULL AND longitude IS NOT NULL
      ) AS nearby WHERE distance_km <= $3 ORDER BY distance_km ASC LIMIT 50`,
      [lat, lng, radiusKm],
    );
    res.json({ radiusKm, stores: result.rows });
  } catch (error) { console.error('Store discovery failed', error); res.status(500).json({ error: 'Unable to find stores right now.' }); }
});

app.listen(port, () => console.log(`Kirana Neighbours API listening on port ${port}`));
