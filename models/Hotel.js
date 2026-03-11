const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  type: String,
  price: Number,
  capacity: Number,
  image: String
});

const hotelSchema = new mongoose.Schema({
  name: String,
  location: String,
  address: String,
  price: Number,
  rating: Number,
  reviews: Number,
  category: String,
  type: String,
  description: String,

  policies: {
    checkIn: String,
    checkOut: String,
    cancellation: String,
    children: String,
    pets: String,
  },

  amenities: [String],
  images: [String],
  rooms: [roomSchema],

  nearbyAttractions: [
    {
      name: String,
      distance: String,
    }
  ]
});

module.exports = mongoose.model("Hotel", hotelSchema);
