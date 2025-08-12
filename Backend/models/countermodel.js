const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // Will store 'driverId' or 'passengerId'
  seq: { type: Number, default: 0 }
}, {
  // Prevent Mongoose from creating an automatic _id for counters
  _id: false, // We're manually controlling the _id field
  versionKey: false // Disable version key
});

module.exports = mongoose.model('Counter', counterSchema);