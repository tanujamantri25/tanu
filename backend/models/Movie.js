const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  genre: {
    type: [String],
    required: true
  },
  language: {
    type: String,
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  rating: {
    type: String, // e.g. PG-13, R, UA
    required: true
  },
  ratingScore: {
    type: Number,
    default: 0
  },
  posterUrl: {
    type: String,
    required: true
  },
  bannerUrl: {
    type: String,
    required: true
  },
  releaseDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['now-showing', 'coming-soon'],
    required: true
  },
  cast: {
    type: [String],
    default: []
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Movie', movieSchema);
