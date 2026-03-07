import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from './db.js';

const app = express();
const upload = multer({ dest: 'uploads/' });
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.post('/api/auth/register', async (req, res) => {
  const { email, password, role = 'user' } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const { rows } = await pool.query(
    'INSERT INTO users(email, password, role) VALUES($1,$2,$3) RETURNING id,email,role',
    [email, hash, role]
  );
  res.status(201).json(rows[0]);
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const { rows } = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
  const user = rows[0];
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
  return res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});

app.get('/api/releases/:slug', async (req, res) => {
  const { slug } = req.params;
  const { rows } = await pool.query(
    `SELECT r.*, a.artist_name, a.display_artist_name, a.verified
     FROM releases r JOIN artists a ON a.id = r.artist_id WHERE r.slug=$1`,
    [slug]
  );
  if (!rows[0]) return res.status(404).json({ message: 'Not found' });
  const links = await pool.query(
    `SELECT pl.*, p.logo_url, p.default_action_text
     FROM platform_links pl JOIN platforms p ON p.id = pl.platform_id WHERE release_id=$1`,
    [rows[0].id]
  );
  return res.json({ ...rows[0], platform_links: links.rows });
});

app.post('/api/releases', upload.single('cover_image'), async (req, res) => {
  const { artist_id, title, release_date, slug, theme = 'light' } = req.body;
  const cover_image = req.file ? `/uploads/${req.file.filename}` : null;
  const { rows } = await pool.query(
    `INSERT INTO releases(artist_id,title,cover_image,release_date,slug,theme)
     VALUES($1,$2,$3,$4,$5,$6) RETURNING *`,
    [artist_id, title, cover_image, release_date, slug, theme]
  );
  return res.status(201).json(rows[0]);
});

app.get('/api/admin/overview', async (_req, res) => {
  const [users, releases, topPlatform] = await Promise.all([
    pool.query('SELECT COUNT(*)::int AS count FROM users'),
    pool.query('SELECT COUNT(*)::int AS count FROM releases'),
    pool.query(
      `SELECT platform_name, COUNT(*)::int AS clicks FROM clicks GROUP BY platform_name ORDER BY clicks DESC LIMIT 1`
    )
  ]);

  return res.json({
    total_users: users.rows[0].count,
    total_releases: releases.rows[0].count,
    top_platform: topPlatform.rows[0] || { platform_name: 'n/a', clicks: 0 }
  });
});

app.listen(process.env.API_PORT || 4000, () => {
  console.log(`API listening on http://localhost:${process.env.API_PORT || 4000}`);
});
