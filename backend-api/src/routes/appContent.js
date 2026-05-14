const express = require('express');
const controller = require('../controllers/appContentController');

const router = express.Router();

router.get('/', controller.getAppContent);
router.put('/', controller.updateAppContent);

module.exports = router;
