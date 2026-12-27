const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const config = require('./config');
const projects = require('./projects.json');

(async () => {
  if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL first.');
  const { database, ...server } = config();
  const db = await mysql.createConnection({ ...server, multipleStatements: true });
  const name = mysql.escapeId(database);
  await db.query(`CREATE DATABASE IF NOT EXISTS ${name}; USE ${name};`);
  await db.query(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  for (const p of projects) {
    await db.execute(
      'REPLACE INTO projects (slug,title,description,tech,url,position) VALUES (?,?,?,?,?,?)',
      [p.slug, p.title, p.description, JSON.stringify(p.tech), p.url, p.position]
    );
  }
  console.log(`Saved ${projects.length} projects.`);
  await db.end();
})().catch((e) => { console.error(e.message || e.code); process.exit(1); });
