const axios = require('axios');

/**
 * Send email to ALL users in database
 */
async function sendToAllUsers() {
  try {
    const response = await axios.post('http://localhost:5000/send-notification', {
      subject: 'Important Announcement',
      message: 'This is a test bulk email sent to all users in the database!',
      // No filters = sends to ALL users
    });
    
    console.log('✅ Response:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

/**
 * Send email to users by ROLE
 */
async function sendToCustomers() {
  try {
    const response = await axios.post('http://localhost:5000/send-notification', {
      subject: 'Special Offer for Customers',
      message: 'Exclusive deal just for our valued customers!',
      role: 'customer'  // Only sends to users with role="customer"
    });
    
    console.log('✅ Response:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

/**
 * Send email to users by DEPARTMENT
 */
async function sendToITDepartment() {
  try {
    const response = await axios.post('http://localhost:5000/send-notification', {
      subject: 'IT Department Meeting',
      message: 'Team meeting scheduled for tomorrow at 10 AM',
      department: 'IT'  // Only sends to users in IT department
    });
    
    console.log('✅ Response:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

/**
 * Send email to users by ROLE + DEPARTMENT
 */
async function sendToITStudents() {
  try {
    const response = await axios.post('http://localhost:5000/send-notification', {
      subject: 'Assignment Reminder',
      message: 'Submit your IT assignment by Friday',
      role: 'student',
      department: 'IT'  // Only IT students
    });
    
    console.log('✅ Response:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

/**
 * Send to database users + custom emails
 */
async function sendToMixed() {
  try {
    const response = await axios.post('http://localhost:5000/send-notification', {
      subject: 'Mixed Recipients Test',
      message: 'This goes to customers + custom emails',
      role: 'customer',
      customEmails: ['extra1@example.com', 'extra2@example.com']
    });
    
    console.log('✅ Response:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

// Choose which function to run:
console.log("Sending bulk email...\n");

// Uncomment the one you want to use:
sendToAllUsers();           // Send to all 10 users
// sendToCustomers();       // Send only to customers (6 users)
// sendToITDepartment();    // Send only to IT department (4 users)
// sendToITStudents();      // Send only to IT students (2 users)
// sendToMixed();           // Send to customers + 2 custom emails
