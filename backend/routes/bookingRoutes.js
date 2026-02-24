const express = require('express');
const router = express.Router();
const bookingController = require('../controller/bookingController');

// GET all bookings
router.get('/', bookingController.getAllBooking);

// POST a new booking
router.post('/', bookingController.addBooking);

module.exports = router;
