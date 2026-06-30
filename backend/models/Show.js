const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  date: {
    type: String, // Format: YYYY-MM-DD
    required: true
  },
  time: {
    type: String, // Format: HH:MM
    required: true
  },
  hallName: {
    type: String, // e.g. Screen 1, Screen 2, Dolby Cinema
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  bookedSeats: {
    type: [String], // Array of seats booked, e.g. ["A1", "A2", "B5"]
    default: []
  },
  totalSeats: {
    type: Number,
    default: 60 // 6 rows (A-F) x 10 seats = 60 seats
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Show', showSchema);
