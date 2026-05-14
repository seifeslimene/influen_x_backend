const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserById,
  getMe,
  updateUser,
  updatePassworduser,
  updateSoc,
  scrapefacebook,
} = require('../controllers/userController');

const { getPageLikes } = require('../controllers/facebookController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', registerUser);
router.post('/login', loginUser);
router.get('/', getUserById);
router.get('/me', protect, getMe);
router.put('/', updateUser);
router.put('/update-password', updatePassworduser);
router.put('/updateSoc', updateSoc);
router.get('/facebook/likes', getPageLikes);

module.exports = router;
