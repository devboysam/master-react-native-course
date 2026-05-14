const express = require('express');
const controller = require('../controllers/modulesController');

const router = express.Router();

router.get('/', controller.getModules);
router.get('/:id', controller.getModuleById);
router.get('/:id/lessons', controller.getModuleLessons);
router.post('/', controller.createModule);
router.put('/:id', controller.updateModule);
router.delete('/:id', controller.deleteModule);

module.exports = router;
