
const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');
const { registerUser, loginUser,getMe } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// --- Multer Storage Configuration ---
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/'); // The folder where files will be stored
  },
  filename(req, file, cb) {
    // Create a unique filename to avoid conflicts
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

// Update the register route to use the upload middleware
router.post('/register', upload.single('profilePicture'), registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe); 
module.exports = router;