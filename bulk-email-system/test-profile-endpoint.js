const axios = require('axios');

async function testProfile() {
  try {
    // First, login to get a token
    console.log('1. Logging in...');
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'testuser@example.com',
      password: 'Test@123'
    });

    if (!loginResponse.data.success) {
      console.log('❌ Login failed:', loginResponse.data.message);
      return;
    }

    const token = loginResponse.data.token;
    console.log('✅ Login successful');

    // Test GET profile
    console.log('\n2. Fetching profile...');
    const getResponse = await axios.get('http://localhost:5000/api/auth/profile', {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (getResponse.data.success) {
      console.log('✅ Profile fetched successfully');
      console.log('Name:', getResponse.data.customer.name);
      console.log('Email:', getResponse.data.customer.email);
      console.log('Phone:', getResponse.data.customer.phone || 'Not set');
    }

    // Test UPDATE profile
    console.log('\n3. Updating profile...');
    const updateResponse = await axios.put(
      'http://localhost:5000/api/auth/profile',
      {
        name: 'Test User Updated',
        phone: '+91 1234567890'
      },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    if (updateResponse.data.success) {
      console.log('✅ Profile updated successfully');
      console.log('New Name:', updateResponse.data.customer.name);
      console.log('New Phone:', updateResponse.data.customer.phone);
    }

    console.log('\n✅ All tests passed!');

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

testProfile();
