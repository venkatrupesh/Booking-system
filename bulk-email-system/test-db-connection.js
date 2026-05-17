const mongoose = require("mongoose");
const User = require("./backend/models/User");
require("dotenv").config({ path: "./backend/.env" });

async function testConnection() {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/emailAutomation";
    console.log("🔗 Connecting to:", mongoURI);
    
    await mongoose.connect(mongoURI);
    console.log("✅ MongoDB connected successfully\n");

    // List all databases
    const admin = mongoose.connection.db.admin();
    const { databases } = await admin.listDatabases();
    console.log("📊 Available databases:");
    databases.forEach(db => console.log(`   - ${db.name}`));
    console.log();

    // List collections in current database
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log("📁 Collections in 'emailAutomation' database:");
    collections.forEach(col => console.log(`   - ${col.name}`));
    console.log();

    // Count users
    const userCount = await User.countDocuments();
    console.log(`👥 Total users in database: ${userCount}\n`);

    // Fetch all users
    if (userCount > 0) {
      const users = await User.find();
      console.log("📋 Users found:");
      users.forEach((user, index) => {
        console.log(`${index + 1}. ${user.name} - ${user.email} (${user.role || 'no role'}, ${user.department || 'no dept'})`);
      });
    } else {
      console.log("⚠️  No users found in database!");
      console.log("\nℹ️  Add users in MongoDB Compass:");
      console.log("   Database: emailAutomation");
      console.log("   Collection: users");
      console.log("   Document format:");
      console.log(`   {
     "name": "John Doe",
     "email": "john@example.com",
     "role": "student",
     "department": "CSE"
   }`);
    }

    mongoose.connection.close();
    console.log("\n✅ Test completed!");
    
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

testConnection();
