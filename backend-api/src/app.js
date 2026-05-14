const express = require('express');
const cors = require('cors');
const { apiRouter } = require('./routes');
const modulesController = require('./controllers/modulesController');
const lessonsController = require('./controllers/lessonsController');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();

const allowlist = new Set([
  'https://masterreactnative.dev',
  'https://www.masterreactnative.dev',
  'https://api.masterreactnative.dev',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173'
]);

const corsOptions = {
  origin: (origin, cb) => {
    if (!origin) {
      return cb(null, true);
    }
    return cb(null, allowlist.has(origin));
  },
  credentials: true
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json({ limit: '2mb' }));

app.get('/health', (req, res) => {
  res.json({ success: true, message: 'API is running' });
});

app.use('/api', apiRouter);

// Legacy routes
app.post('/modules', modulesController.createModule);
app.post('/lessons', lessonsController.createLesson);
app.put('/lessons/:id', lessonsController.updateLesson);
app.delete('/lessons/:id', lessonsController.deleteLesson);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Not found' });
});

app.use(errorHandler);

module.exports = app;
