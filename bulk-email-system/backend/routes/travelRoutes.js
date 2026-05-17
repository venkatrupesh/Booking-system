const express = require('express');
const router = express.Router();
const travelApiService = require('../services/travelApiService');

// Search trains
router.get('/trains/search', async (req, res) => {
  try {
    const { from, to, date } = req.query;

    if (!from || !to || !date) {
      return res.status(400).json({
        success: false,
        message: 'Please provide from, to, and date parameters'
      });
    }

    const trains = await travelApiService.searchTrains(from, to, date);
    res.json(trains);

  } catch (error) {
    console.error('Train search error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search trains'
    });
  }
});

// Get train schedule
router.get('/trains/:trainNumber/schedule', async (req, res) => {
  try {
    const { trainNumber } = req.params;
    const schedule = await travelApiService.getTrainSchedule(trainNumber);
    res.json(schedule);

  } catch (error) {
    console.error('Train schedule error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch train schedule'
    });
  }
});

// Search flights
router.get('/flights/search', async (req, res) => {
  try {
    const { from, to, date } = req.query;

    if (!from || !to || !date) {
      return res.status(400).json({
        success: false,
        message: 'Please provide from, to, and date parameters'
      });
    }

    const flights = await travelApiService.searchFlights(from, to, date);
    res.json(flights);

  } catch (error) {
    console.error('Flight search error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search flights'
    });
  }
});

// Get bus location (GPS tracking)
router.get('/bus/track/:bookingId', async (req, res) => {
  try {
    const { bookingId } = req.params;
    const location = await travelApiService.getBusLocation(bookingId);
    res.json(location);

  } catch (error) {
    console.error('Bus tracking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bus location'
    });
  }
});

module.exports = router;
