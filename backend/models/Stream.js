const mongoose = require('mongoose');

const streamSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  language: {
    type: String,
    required: true,
  },
  genre: {
    type: String,
    required: true,
  },
  duration: {
    type: Number, // in minutes
  },
  price: {
    type: Number,
    required: true,
  },
  posterUrl: {
    type: String,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Stream', streamSchema);
