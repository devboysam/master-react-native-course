const express = require('express');
const controller = require('../controllers/lessonsController');

const router = express.Router();

router.get('/:id', controller.getLessonById);
router.post('/', controller.createLesson);
router.put('/:id', controller.updateLesson);
router.delete('/:id', controller.deleteLesson);

module.exports = router;
