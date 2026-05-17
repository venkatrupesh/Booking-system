const axios = require('axios');

async function testEmail() {
  try {
    const response = await axios.post('http://localhost:5000/send-notification', {
  subject: 'hi',
  message: 'Remainder',
  customEmails: ['vnktrupesh@gmail.com', 'rushirupesh578@gmail.com'],
  // OR filter by role/department from database
  role: 'student',
  department: 'IT'

    });
    
    console.log('✅ Response:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    if (error.code) console.error('Error Code:', error.code);
    if (error.errno) console.error('Error Number:', error.errno);
  }
}

testEmail();
