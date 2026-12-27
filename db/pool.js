const mysql = require('mysql2/promise');
const config = require('./config');

// Without DATABASE_URL the site still runs, using db/projects.json.
module.exports = process.env.DATABASE_URL
  ? mysql.createPool({ ...config(), connectionLimit: 3 })
  : null;
