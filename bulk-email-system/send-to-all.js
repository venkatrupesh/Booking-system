const axios = require('axios');

// ✏️ CUSTOMIZE YOUR MESSAGE HERE
const emailData = {
  subject: 'Ticket confirmation',
  message: 'Hello! Your ticket has confirmed!',
  // Leave empty to send to ALL users in database
  // Or add filters:
  // role: 'student',        // Only students
  // department: 'CSE',      // Only CSE department
};

async function sendToAllUsers() {
  try {
    console.log('📧 Sending email to all users in database...\n');
    
    const response = await axios.post('http://localhost:5000/send-notification', emailData);
    
    console.log('✅ Success!');
    console.log(`📊 Total Recipients: ${response.data.totalRecipients}`);
    console.log(`📨 Message: ${response.data.message}\n`);
    console.log('👀 Check the worker terminal to see email details!');
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    console.log('\n⚠️  Make sure:');
    console.log('1. MongoDB is running');
    console.log('2. API server is running (node backend/server.js)');
    console.log('3. Worker is running (node backend/worker.js)');
  }
}

sendToAllUsers();
