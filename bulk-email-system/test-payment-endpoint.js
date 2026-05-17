const axios = require('axios');

async function testPayment() {
  try {
    console.log('Testing payment create-order endpoint...\n');

    const response = await axios.post('http://localhost:5000/api/payment/create-order', {
      amount: 1200,
      currency: 'INR',
      bookingData: {
        bookingType: 'bus',
        customerEmail: 'test@example.com'
      }
    });

    console.log('✅ Success!');
    console.log('Response:', JSON.stringify(response.data, null, 2));

  } catch (error) {
    console.error('❌ Error:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else {
      console.error('Message:', error.message);
    }
  }
}

testPayment();
