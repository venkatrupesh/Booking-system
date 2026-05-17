/**
 * Direct SMS Test - Tests Fast2SMS API directly
 * Run this to verify SMS is working before testing full registration
 */

require('dotenv').config({ path: './backend/.env' });
const axios = require('axios');
const https = require('https');

// Create axios instance with SSL certificate handling
const axiosInstance = axios.create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false // Disable SSL verification for Fast2SMS
  })
});

const FAST2SMS_API_KEY = process.env.FAST2SMS_API_KEY;

// ⚠️ CHANGE THIS TO YOUR PHONE NUMBER! ⚠️
const TEST_PHONE = '9182094755'; // <-- PUT YOUR 10-DIGIT PHONE NUMBER HERE

console.log('🧪 Testing Fast2SMS Direct API Call\n');
console.log('⚠️  IMPORTANT: Make sure TEST_PHONE is set to YOUR phone number!');
console.log('   Current TEST_PHONE:', TEST_PHONE);
console.log('');

// Check API key
console.log('1️⃣ Checking API Key...');
if (!FAST2SMS_API_KEY) {
  console.error('❌ FAST2SMS_API_KEY not found in .env file!');
  process.exit(1);
}
console.log('✅ API Key found');
console.log('   Length:', FAST2SMS_API_KEY.length);
console.log('   First 10 chars:', FAST2SMS_API_KEY.substring(0, 10) + '...');
console.log('   Last 10 chars:', '...' + FAST2SMS_API_KEY.substring(FAST2SMS_API_KEY.length - 10));
console.log('');

// Test SMS
console.log('2️⃣ Sending Test SMS...');
console.log('   To:', TEST_PHONE);
console.log('   Message: Test OTP code');
console.log('');

const testOTP = '123456';

async function sendTestSMS() {
  try {
    const response = await axiosInstance.post(
      'https://www.fast2sms.com/dev/bulkV2',
      {
        route: 'v3',
        sender_id: 'TXTIND',
        message: `Your BookEase verification code is: ${testOTP}. Valid for 10 minutes. Do not share this code with anyone.`,
        language: 'english',
        flash: 0,
        numbers: TEST_PHONE
      },
      {
        headers: {
          'authorization': FAST2SMS_API_KEY,
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('✅ SMS API Response:');
    console.log(JSON.stringify(response.data, null, 2));
    console.log('');
    console.log('📱 Check your phone for SMS!');
    console.log('   Phone:', TEST_PHONE);
    console.log('   Expected code:', testOTP);
    console.log('');
    console.log('If SMS arrives → Fast2SMS is working! ✅');
    console.log('If no SMS → Check Fast2SMS dashboard for errors');
    console.log('Dashboard: https://www.fast2sms.com/dashboard');

  } catch (error) {
    console.error('❌ SMS Failed!');
    console.error('');
    console.error('Error Details:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.error('Message:', error.message);
    }
    console.error('');
    console.error('Common Issues:');
    console.error('1. Invalid API key');
    console.error('2. No SMS credits remaining');
    console.error('3. Invalid phone number format');
    console.error('4. API key not activated');
    console.error('');
    console.error('Check: https://www.fast2sms.com/dashboard');
  }
}

sendTestSMS();
