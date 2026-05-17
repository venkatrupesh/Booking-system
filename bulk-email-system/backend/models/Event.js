const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Concert', 'Movie', 'Sports', 'Theater', 'Conference', 'Comedy', 'Festival'],
    required: true 
  },
  venue: {
    name: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    capacity: { type: Number, required: true }
  },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  duration: { type: String }, // e.g., "2 hours"
  
  pricing: {
    vip: { type: Number, default: 0 },
    premium: { type: Number, default: 0 },
    regular: { type: Number, required: true }
  },
  
  seating: {
    vip: { total: Number, available: Number },
    premium: { total: Number, available: Number },
    regular: { total: Number, available: Number }
  },
  
  images: [String],
  organizer: {
    name: String,
    contact: String,
    email: String
  },
  
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  
  featured: { type: Boolean, default: false },
  tags: [String],
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update available seats
eventSchema.methods.bookSeats = function(seatType, quantity) {
  if (this.seating[seatType].available >= quantity) {
    this.seating[seatType].available -= quantity;
    return true;
  }
  return false;
};

eventSchema.methods.releaseSeats = function(seatType, quantity) {
  this.seating[seatType].available += quantity;
};

module.exports = mongoose.model("Event", eventSchema);
