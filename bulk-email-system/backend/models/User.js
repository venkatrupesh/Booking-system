const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    unique: true,
  },
  role: {
    type: String,
    enum: ["student", "committee", "admin"],
    default: "student",
  },
  department: String,
});

module.exports = mongoose.model("User", userSchema);
