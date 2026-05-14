const express = require('express');
const modulesRouter = require('./modules');
const lessonsRouter = require('./lessons');
const appContentRouter = require('./appContent');
const lessonsController = require('../controllers/lessonsController');

const router = express.Router();

router.use('/modules', modulesRouter);
router.use('/lessons', lessonsRouter);
router.use('/app-content', appContentRouter);

router.get('/lesson/:id', lessonsController.getLessonById);

module.exports = { apiRouter: router };
