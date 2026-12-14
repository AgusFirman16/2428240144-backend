const express = require('express');
const kandidatController = require('../controllers/kandidatController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

const router = express.Router();

// Publik (siap dipakai Kuis 2 tanpa login)
router.get('/', kandidatController.list);
router.get('/:id', kandidatController.getById);

// Wajib Login (Tugas 4)
router.post('/', protect, kandidatController.create);
router.put('/:id', protect, kandidatController.update);

// Wajib Login + Khusus Admin (Tugas 4)
router.delete('/:id', protect, adminOnly, kandidatController.remove);

module.exports = router;