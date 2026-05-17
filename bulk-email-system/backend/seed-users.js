const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/bulk-email-db")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Sample users - REPLACE WITH YOUR REAL EMAIL ADDRESSES
const users = [
  { name: "User 1", email: "user1@example.com", role: "customer", department: "Sales" },
  { name: "User 2", email: "user2@example.com", role: "customer", department: "Sales" },
  { name: "User 3", email: "user3@example.com", role: "customer", department: "IT" },
  { name: "User 4", email: "user4@example.com", role: "customer", department: "IT" },
  { name: "User 5", email: "user5@example.com", role: "student", department: "IT" },
  { name: "User 6", email: "user6@example.com", role: "student", department: "IT" },
  { name: "User 7", email: "user7@example.com", role: "student", department: "Sales" },
  { name: "User 8", email: "user8@example.com", role: "customer", department: "Marketing" },
  { name: "User 9", email: "user9@example.com", role: "customer", department: "Marketing" },
  { name: "User 10", email: "user10@example.com", role: "student", department: "Marketing" },
];

async function seedUsers() {
  try {
    // Clear existing users (optional)
    await User.deleteMany({});
    console.log("🗑️  Cleared existing users\n");

    // Insert new users
    const result = await User.insertMany(users);
    
    console.log(`✅ Successfully added ${result.length} users to database!\n`);
    console.log("📋 Users added:");
    result.forEach((user, index) => {
      console.log(`${index + 1}. ${user.name} - ${user.email} (${user.role}, ${user.department})`);
    });

    console.log("\n✨ Database is ready! You can now send bulk emails.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding users:", error.message);
    process.exit(1);
  }
}

seedUsers();
