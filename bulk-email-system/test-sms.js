require('dotenv').config({ path: './backend/.env' });
const smsService = require('./backend/services/smsService');

async function testSMS() {
  console.log('📱 Testing Fast2SMS Integration...\n');

  // Replace with your phone number (10 digits, no +91)
  const testPhone = '9876543210'; // CHANGE THIS TO YOUR NUMBER

  console.log(`Sending test SMS to: ${testPhone}`);
  console.log('API Key configured:', !!process.env.FAST2SMS_API_KEY);
  console.log('');

  // Test 1: Simple SMS
  console.log('Test 1: Sending simple SMS...');
  const result1 = await smsService.sendSMS(
    testPhone,
    'Test SMS from BookEase! If you receive this, SMS integration is working perfectly! 🎉'
  );
  console.log('Result:', result1);
  console.log('');

  // Test 2: OTP SMS
  console.log('Test 2: Sending OTP SMS...');
  const result2 = await smsService.sendOTP(testPhone, '123456');
  console.log('Result:', result2);
  console.log('');

  // Test 3: Booking Confirmation SMS
  console.log('Test 3: Sending booking confirmation SMS...');
  const result3 = await smsService.sendBookingConfirmation(testPhone, {
    bookingId: 'BUS1234567890',
    from: 'Mumbai',
    to: 'Pune',
    journeyDate: '2026-05-20',
    numberOfSeats: 2
  });
  console.log('Result:', result3);
  console.log('');

  // Test 4: Check Balance
  console.log('Test 4: Checking SMS balance...');
  const balance = await smsService.checkBalance();
  console.log('Balance:', balance);
  console.log('');

  console.log('✅ All tests completed!');
  console.log('');
  console.log('If you received SMS:');
  console.log('  ✅ Fast2SMS is working!');
  console.log('  ✅ Your app can send SMS notifications');
  console.log('');
  console.log('If you did NOT receive SMS:');
  console.log('  1. Check if API key is correct in .env');
  console.log('  2. Verify phone number is correct');
  console.log('  3. Check Fast2SMS dashboard for errors');
}

testSMS().catch(console.error);
