// Turns DATABASE_URL (mysql://user:password@host:port/database) into mysql2 settings.
try { process.loadEnvFile(require('path').join(__dirname, '..', '.env')); } catch {}
module.exports = () => {
  const u = new URL(process.env.DATABASE_URL);
  const local = ['localhost', '127.0.0.1'].includes(u.hostname);
  return {
    host: u.hostname,
    port: Number(u.port || 3306),
    user: decodeURIComponent(u.username),
    password: decodeURIComponent(u.password),
    database: u.pathname.slice(1) || 'portfolio',
    ssl: local ? undefined : { minVersion: 'TLSv1.2' }
  };
};
