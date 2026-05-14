const mysql = require('mysql2/promise');

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'mrn',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'master_react_native',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: Number(process.env.DB_CONNECT_TIMEOUT || 10000)
};

if (String(process.env.DB_SSL).toLowerCase() === 'true') {
  dbConfig.ssl = { rejectUnauthorized: false };
}

let pool;

function getPool() {
  if (!pool) {
    pool = mysql.createPool(dbConfig);
  }
  return pool;
}

async function query(sql, params = []) {
  const [rows] = await getPool().execute(sql, params);
  return rows;
}

async function execute(sql, params = []) {
  const [result] = await getPool().execute(sql, params);
  return result;
}

module.exports = {
  getPool,
  query,
  execute,
  dbConfig
};
