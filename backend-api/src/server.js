const app = require('./app');
const { initializeDatabase } = require('./config/initializeDatabase');

async function startServer() {
  try {
    await initializeDatabase();
    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`API listening on port ${port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

module.exports = { startServer };
