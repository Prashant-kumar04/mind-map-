// server/routes/mindMapRoutes.js

const express = require('express');
const router = express.Router();
const {
  getMindMaps,
  createMindMap,
  updateMindMap,
  deleteMindMap,
} = require('../controllers/mindMapController');
const { protect } = require('../middleware/authMiddleware');

// All these routes are protected and require a valid token
router.route('/')
  .get(protect, getMindMaps)
  .post(protect, createMindMap);

router.route('/:id')
  .put(protect, updateMindMap)
  .delete(protect, deleteMindMap);

module.exports = router;