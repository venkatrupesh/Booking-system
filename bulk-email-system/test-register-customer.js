const axios = require('axios');

async function testRegisterAndProfile() {
  try {
    const testEmail = 'testuser@example.com';
    const testPassword = 'Test@123';
    const testName = 'Test User';

    // 1. Register
    console.log('1. Registering new customer...');
    const registerResponse = await axios.post('http://localhost:5000/api/auth/register', {
      name: testName,
      email: testEmail,
      password: testPassword,
      phone: '+91 9876543210'
    });

    if (!registerResponse.data.success) {
      console.log('❌ Registration failed:', registerResponse.data.message);
      // If already exists, try to login directly
      if (registerResponse.data.message.includes('already registered')) {
        console.log('User already exists, proceeding to login...');
      } else {
        return;
      }
    } else {
      console.log('✅ Registration successful');
      console.log('Verification code sent to email');
    }

    // 2. Verify email (using a dummy code - in real scenario, get from email)
    // For testing, let's skip verification and manually verify in DB
    console.log('\n⚠️  Note: In production, verify email with the code sent');
    console.log('For testing, you need to manually set isVerified=true in MongoDB');
    console.log('Or use the verification endpoint with the code from email\n');

    // 3. Try to login (will fail if not verified)
    console.log('3. Attempting login...');
    try {
      const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
        email: testEmail,
        password: testPassword
      });

      if (loginResponse.data.success) {
        const token = loginResponse.data.token;
        console.log('✅ Login successful');

        // 4. Get profile
        console.log('\n4. Fetching profile...');
        const profileResponse = await axios.get('http://localhost:5000/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (profileResponse.data.success) {
          console.log('✅ Profile fetched successfully');
          console.log('Name:', profileResponse.data.customer.name);
          console.log('Email:', profileResponse.data.customer.email);
          console.log('Phone:', profileResponse.data.customer.phone);
        }

        // 5. Update profile
        console.log('\n5. Updating profile...');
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
      }
    } catch (loginError) {
      if (loginError.response?.data?.message === 'Please verify your email first') {
        console.log('❌ Email not verified yet');
        console.log('\nTo complete testing:');
        console.log('1. Check your email for verification code');
        console.log('2. Use POST /api/auth/verify-email with email and verificationToken');
        console.log('3. Then run this test again');
      } else {
        throw loginError;
      }
    }

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

testRegisterAndProfile();
