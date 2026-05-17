const axios = require('axios');

async function testBusBooking() {
  try {
    console.log('Testing bus booking endpoint...\n');
    
    const testData = {
      from: 'Mumbai',
      to: 'Pune',
      journeyDate: '2026-05-10',
      busOperator: 'RedBus Express',
      busType: 'AC Sleeper',
      seatType: 'sleeper',
      numberOfSeats: 1,
      boardingPoint: 'Dadar',
      droppingPoint: 'Swargate',
      passengers: [{
        name: 'Test User',
        age: 25,
        gender: 'male'
      }],
      email: 'test@example.com',
      phone: '+919876543210',
      insurance: false,
      specialRequests: ''
    };

    const response = await axios.post('http://localhost:5000/api/bookings/bus', testData);
    
    console.log('✅ Success!');
    console.log('Response:', response.data);
    
  } catch (error) {
    console.error('❌ Error:', error.response?.status, error.response?.statusText);
    console.error('Message:', error.response?.data || error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\n⚠️  Server is not running! Start it with: node backend/server.js');
    } else if (error.response?.status === 404) {
      console.error('\n⚠️  Endpoint not found! Make sure you restarted the server after adding the endpoint.');
    }
  }
}

testBusBooking();
