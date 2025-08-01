const express = require('express');
const router = express.Router();
const {
  registerForEvent,
  getUserRegistrations,
} = require('../controllers/registrationController');
const authMiddleware = require('../middleware/authMiddleware');

// Register for an event (protected)
router.post('/', authMiddleware, registerForEvent);

// Get user registrations (protected)
router.get('/', authMiddleware, getUserRegistrations);

module.exports = router;
