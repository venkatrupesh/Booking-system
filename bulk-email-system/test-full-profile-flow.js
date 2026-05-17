const mongoose = require('mongoose');
const Customer = require('./backend/models/Customer');
require('dotenv').config();

async function setupTestCustomer() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/emailAutomation');
    console.log('✅ Connected to MongoDB\n');

    const testEmail = 'testuser@example.com';

    // Find or create test customer
    let customer = await Customer.findOne({ email: testEmail });

    if (!customer) {
      console.log('Creating new test customer...');
      customer = new Customer({
        name: 'Test User',
        email: testEmail,
        password: 'Test@123',
        phone: '+91 9876543210',
        isVerified: true // Skip verification for testing
      });
      await customer.save();
      console.log('✅ Test customer created');
    } else {
      // Make sure it's verified
      if (!customer.isVerified) {
        customer.isVerified = true;
        await customer.save();
        console.log('✅ Test customer verified');
      } else {
        console.log('✅ Test customer already exists and is verified');
      }
    }

    console.log('\n📋 Test Customer Details:');
    console.log('Email:', testEmail);
    console.log('Password: Test@123');
    console.log('Name:', customer.name);
    console.log('Phone:', customer.phone);
    console.log('\n✅ You can now test the profile page in the frontend!');
    console.log('Login with: testuser@example.com / Test@123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

setupTestCustomer();
