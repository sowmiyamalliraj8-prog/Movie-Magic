
const express = require('express');
const router = express.Router();

const Booking = require('../models/Booking');

// POST - Save Booking
router.post('/', async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    const savedBooking = await newBooking.save();

    res.status(201).json({
      message: 'Booking saved successfully!',
      booking: savedBooking
    });
  } catch (error) {
    res.status(500).json({
      message: 'Booking failed',
      error: error.message
    });
  }
});

// GET - Get All Bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch bookings',
      error: error.message
    });
  }
});

// GET - Get Already Booked Seats
router.get('/seats', async (req, res) => {
  try {
    const { movie, theatre, date, time } = req.query;

    if (!movie || !theatre || !date || !time) {
      return res.status(400).json({
        message: 'Please provide all show details'
      });
    }

    const bookings = await Booking.find({
      movie,
      theatre,
      date,
      time
    });

    const bookedSeats = bookings.flatMap(
      booking => booking.seats
    );

    res.status(200).json({
      bookedSeats
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch booked seats',
      error: error.message
    });
  }
});

// DELETE - Cancel Booking
router.delete('/:id', async (req, res) => {
  try {
    const deletedBooking = await Booking.findByIdAndDelete(
      req.params.id
    );

    if (!deletedBooking) {
      return res.status(404).json({
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      message: 'Booking cancelled successfully!'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to cancel booking',
      error: error.message
    });
  }
});

module.exports = router;
