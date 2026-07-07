const express = require('express');
const router = express.Router();
const {
  getStats, getUsers, updateUserRole, deleteUser,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.route('/users').get(getUsers);
router.route('/users/:id').put(updateUserRole).delete(deleteUser);

module.exports = router;
