const express = require('express');
const fakultasController = require('../controllers/fakultasController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', fakultasController.list);
router.post('/', protect, adminOnly, fakultasController.create);

module.exports = router;