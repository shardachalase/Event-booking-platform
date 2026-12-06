const express = require('express');
const router = express.Router();
const { createContactMessage, getContactMessages } = require('../controllers/contactController');
const { protect, admin } = require('../middleware/auth');

router.post('/', createContactMessage);
router.get('/', protect, admin, getContactMessages);

module.exports = router;
