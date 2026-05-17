const axios = require('axios');

async function testRoute() {
  try {
    // Test if server is running
    console.log('1. Testing if server is running...');
    const healthCheck = await axios.get('http://localhost:5000/');
    console.log('✅ Server is running');

    // Test if payment route exists
    console.log('\n2. Testing payment route...');
    const response = await axios.post('http://localhost:5000/api/payment/create-order', {
      amount: 100,
      currency: 'INR'
    });
    
    console.log('✅ Payment route works!');
    console.log('Response:', response.data);

  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.error('❌ Server is not running on port 5000');
    } else if (error.response) {
      console.error('❌ Route error:');
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
      console.error('URL:', error.config.url);
    } else {
      console.error('❌ Error:', error.message);
    }
  }
}

testRoute();
