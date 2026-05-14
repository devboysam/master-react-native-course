const mysql = require('mysql2/promise');
const { getPool, dbConfig } = require('./db');

const DEFAULT_CONTENT = {
  welcome_title: 'Master React Native',
  welcome_description: 'A practical React Native course app...',
  motivation_text: 'Daily Motivation',
  motivation_quote: 'Keep up the great work!'
};

async function initializeDatabase() {
  const baseConfig = {
    host: dbConfig.host,
    port: dbConfig.port,
    user: dbConfig.user,
    password: dbConfig.password
  };

  if (dbConfig.ssl) {
    baseConfig.ssl = dbConfig.ssl;
  }

  const connection = await mysql.createConnection(baseConfig);
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\``);
  await connection.end();

  const pool = getPool();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS modules (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      prerequisites TEXT,
      icon VARCHAR(255) DEFAULT 'book',
      image_url VARCHAR(2048) DEFAULT NULL,
      background_color CHAR(7) DEFAULT '#EAF2FF',
      order_index INT DEFAULT 0
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS lessons (
      id INT AUTO_INCREMENT PRIMARY KEY,
      module_id INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      content LONGTEXT,
      read_time INT DEFAULT 5,
      lesson_order INT DEFAULT 0,
      CONSTRAINT fk_lessons_module FOREIGN KEY (module_id)
        REFERENCES modules(id)
        ON DELETE CASCADE
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS app_content (
      id INT PRIMARY KEY,
      welcome_title VARCHAR(255) NOT NULL,
      welcome_description TEXT NOT NULL,
      motivation_text TEXT NOT NULL,
      motivation_quote TEXT NOT NULL
    )
  `);

  const [rows] = await pool.query('SELECT id FROM app_content WHERE id = 1');
  if (!rows.length) {
    await pool.query(
      'INSERT INTO app_content (id, welcome_title, welcome_description, motivation_text, motivation_quote) VALUES (1, ?, ?, ?, ?)',
      [
        DEFAULT_CONTENT.welcome_title,
        DEFAULT_CONTENT.welcome_description,
        DEFAULT_CONTENT.motivation_text,
        DEFAULT_CONTENT.motivation_quote
      ]
    );
  }
}

module.exports = { initializeDatabase };
