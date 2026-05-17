require('dotenv').config();

console.log('🔍 Testing Environment Variables...\n');

console.log('EMAIL_USER:', process.env.EMAIL_USER ? '✅ Set' : '❌ Not set');
console.log('RAPIDAPI_KEY:', process.env.RAPIDAPI_KEY ? '✅ Set' : '❌ Not set');
console.log('GOOGLE_MAPS_API_KEY:', process.env.GOOGLE_MAPS_API_KEY ? '✅ Set' : '❌ Not set');
console.log('FAST2SMS_API_KEY:', process.env.FAST2SMS_API_KEY ? '✅ Set' : '❌ Not set');

console.log('\n📱 Fast2SMS API Key:');
if (process.env.FAST2SMS_API_KEY) {
  const key = process.env.FAST2SMS_API_KEY;
  console.log('Length:', key.length);
  console.log('First 10 chars:', key.substring(0, 10) + '...');
  console.log('Last 10 chars:', '...' + key.substring(key.length - 10));
} else {
  console.log('❌ NOT FOUND!');
  console.log('\nMake sure .env file has:');
  console.log('FAST2SMS_API_KEY=your_key_here');
}

console.log('\n✅ Test complete!');
