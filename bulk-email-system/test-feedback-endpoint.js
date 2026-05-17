const axios = require('axios');

async function testFeedback() {
  try {
    console.log('Testing feedback endpoint...\n');

    const feedbackData = {
      name: 'Test User',
      email: 'test@example.com',
      bookingId: 'BUS1234567890',
      rating: 5,
      category: 'general',
      message: 'This is a test feedback message. The system works great!'
    };

    console.log('Sending feedback:', feedbackData);

    const response = await axios.post('http://localhost:5000/api/feedback', feedbackData);

    console.log('\n✅ Success!');
    console.log('Response:', response.data);

  } catch (error) {
    console.error('\n❌ Error:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else {
      console.error('Message:', error.message);
    }
  }
}

testFeedback();
