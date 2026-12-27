const express = require('express');
const pool = require('../db/pool');
const fallback = require('../db/projects.json');

const app = express();
app.use(express.json({ limit: '10kb' }));

app.get('/api/projects', async (req, res) => {
  if (!pool) return res.json(fallback);
  try {
    const [rows] = await pool.query('SELECT slug,title,description,tech,url FROM projects ORDER BY position');
    res.json(rows.map((r) => ({ ...r, tech: JSON.parse(r.tech) })));
  } catch (e) {
    console.error(e.message);
    res.json(fallback);
  }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  const ok = [name, email, message].every((v) => typeof v === 'string' && v.trim());
  if (!ok || !/^\S+@\S+\.\S+$/.test(email) || name.length > 100 || email.length > 200 || message.length > 2000) {
    return res.status(400).json({ error: 'Enter your name, a valid email and a message.' });
  }
  const direct = 'Please email vutukuruvasavi59@gmail.com instead.';
  if (!pool) return res.status(503).json({ error: `The form is not set up yet. ${direct}` });
  try {
    await pool.execute('INSERT INTO messages (name,email,message) VALUES (?,?,?)', [name.trim(), email.trim(), message.trim()]);
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ error: `Your message was not saved. ${direct}` });
  }
});

module.exports = app;
