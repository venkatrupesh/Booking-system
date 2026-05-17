const axios = require('axios');

/**
 * Travel API Service
 * Integrates with RapidAPI for real-time bus, train, and flight data
 * 
 * Setup Instructions:
 * 1. Sign up at https://rapidapi.com/
 * 2. Subscribe to these APIs:
 *    - IRCTC API for trains: https://rapidapi.com/IRCTCAPI/api/irctc1
 *    - Aviation Edge for flights
 * 3. Add your RapidAPI key to .env file: RAPIDAPI_KEY=your_key_here
 */

class TravelApiService {
  constructor() {
    this.rapidApiKey = process.env.RAPIDAPI_KEY || '';
    this.rapidApiHost = {
      irctc: 'irctc1.p.rapidapi.com',
      flights: 'aviation-edge.p.rapidapi.com'
    };
  }

  /**
   * Search trains between stations
   */
  async searchTrains(from, to, date) {
    try {
      if (!this.rapidApiKey) {
        return this.getMockTrainData(from, to);
      }

      const response = await axios.get('https://irctc1.p.rapidapi.com/api/v1/searchTrain', {
        params: { from, to, date },
        headers: {
          'X-RapidAPI-Key': this.rapidApiKey,
          'X-RapidAPI-Host': this.rapidApiHost.irctc
        }
      });

      return response.data;
    } catch (error) {
      console.error('Train API error:', error.message);
      return this.getMockTrainData(from, to);
    }
  }

  /**
   * Get train schedule
   */
  async getTrainSchedule(trainNumber) {
    try {
      if (!this.rapidApiKey) {
        return this.getMockTrainSchedule(trainNumber);
      }

      const response = await axios.get(`https://irctc1.p.rapidapi.com/api/v1/getTrainSchedule`, {
        params: { trainNo: trainNumber },
        headers: {
          'X-RapidAPI-Key': this.rapidApiKey,
          'X-RapidAPI-Host': this.rapidApiHost.irctc
        }
      });

      return response.data;
    } catch (error) {
      console.error('Train schedule API error:', error.message);
      return this.getMockTrainSchedule(trainNumber);
    }
  }

  /**
   * Search flights
   */
  async searchFlights(from, to, date) {
    try {
      if (!this.rapidApiKey) {
        return this.getMockFlightData(from, to);
      }

      const response = await axios.get('https://aviation-edge.p.rapidapi.com/v2/public/flights', {
        params: {
          depIata: from,
          arrIata: to,
          date: date
        },
        headers: {
          'X-RapidAPI-Key': this.rapidApiKey,
          'X-RapidAPI-Host': this.rapidApiHost.flights
        }
      });

      return response.data;
    } catch (error) {
      console.error('Flight API error:', error.message);
      return this.getMockFlightData(from, to);
    }
  }

  /**
   * Mock data generators for development/testing
   */
  getMockTrainData(from, to) {
    const trains = [
      {
        trainNumber: '12301',
        trainName: 'Rajdhani Express',
        from: from,
        to: to,
        departure: '16:55',
        arrival: '08:35',
        duration: '15h 40m',
        classes: ['1A', '2A', '3A'],
        availability: {
          '1A': 12,
          '2A': 45,
          '3A': 89
        },
        price: {
          '1A': 3500,
          '2A': 2100,
          '3A': 1400
        },
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      },
      {
        trainNumber: '12951',
        trainName: 'Mumbai Rajdhani',
        from: from,
        to: to,
        departure: '17:00',
        arrival: '08:35',
        duration: '15h 35m',
        classes: ['1A', '2A', '3A'],
        availability: {
          '1A': 8,
          '2A': 32,
          '3A': 67
        },
        price: {
          '1A': 3600,
          '2A': 2200,
          '3A': 1450
        },
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      },
      {
        trainNumber: '12137',
        trainName: 'Punjab Mail',
        from: from,
        to: to,
        departure: '19:40',
        arrival: '14:10',
        duration: '18h 30m',
        classes: ['2A', '3A', 'SL'],
        availability: {
          '2A': 28,
          '3A': 54,
          'SL': 156
        },
        price: {
          '2A': 1800,
          '3A': 1200,
          'SL': 450
        },
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      }
    ];

    return {
      success: true,
      data: trains,
      source: 'mock'
    };
  }

  getMockTrainSchedule(trainNumber) {
    return {
      success: true,
      trainNumber: trainNumber,
      trainName: 'Rajdhani Express',
      schedule: [
        { station: 'Mumbai Central', arrival: '--', departure: '16:55', day: 1 },
        { station: 'Surat', arrival: '20:15', departure: '20:20', day: 1 },
        { station: 'Vadodara', arrival: '21:45', departure: '21:50', day: 1 },
        { station: 'Ratlam', arrival: '01:10', departure: '01:15', day: 2 },
        { station: 'Kota', arrival: '04:50', departure: '04:55', day: 2 },
        { station: 'New Delhi', arrival: '08:35', departure: '--', day: 2 }
      ],
      source: 'mock'
    };
  }

  getMockFlightData(from, to) {
    const airlines = ['IndiGo', 'Air India', 'SpiceJet', 'Vistara', 'Go First'];
    const flights = [];

    for (let i = 0; i < 5; i++) {
      const departureHour = 6 + (i * 3);
      const duration = 2 + Math.random();
      const arrivalHour = departureHour + duration;

      flights.push({
        flightNumber: `${airlines[i].substring(0, 2).toUpperCase()}${1000 + i}`,
        airline: airlines[i],
        from: from,
        to: to,
        departure: `${String(Math.floor(departureHour)).padStart(2, '0')}:${String(Math.floor((departureHour % 1) * 60)).padStart(2, '0')}`,
        arrival: `${String(Math.floor(arrivalHour)).padStart(2, '0')}:${String(Math.floor((arrivalHour % 1) * 60)).padStart(2, '0')}`,
        duration: `${Math.floor(duration)}h ${Math.floor((duration % 1) * 60)}m`,
        price: {
          economy: Math.floor(3000 + Math.random() * 2000),
          business: Math.floor(8000 + Math.random() * 4000)
        },
        seatsAvailable: {
          economy: Math.floor(20 + Math.random() * 80),
          business: Math.floor(5 + Math.random() * 15)
        },
        stops: i % 2 === 0 ? 0 : 1
      });
    }

    return {
      success: true,
      data: flights,
      source: 'mock'
    };
  }

  /**
   * Get bus tracking data (GPS coordinates)
   * In production, integrate with bus operator's GPS API
   */
  async getBusLocation(bookingId) {
    // Mock GPS data - in production, call actual GPS tracking API
    return {
      success: true,
      bookingId: bookingId,
      location: {
        lat: 19.0760 + (Math.random() - 0.5) * 0.5,
        lng: 72.8777 + (Math.random() - 0.5) * 0.5,
        speed: Math.floor(Math.random() * 60) + 20,
        lastUpdated: new Date().toISOString(),
        status: 'On Time',
        nextStop: 'Pune Station',
        eta: '2 hours 30 minutes'
      },
      source: 'mock'
    };
  }
}

module.exports = new TravelApiService();
