const mongoose = require('mongoose');
const Counter = require('./countermodel');

// For pickup/drop point
const pickupDropPointSchema = new mongoose.Schema({
  location: { type: String, required: true },
  time: { type: String, required: true } // HH:MM format
});

// For via stop
const viaStopSchema = new mongoose.Schema({
  location: { type: String, required: true },
  duration: { type: String, required: true } // in minutes
});


const routeSchema = new mongoose.Schema({
  routeId : { type: Number, unique: true, sparse: true},
  from: { type: String, required: true },
  to: { type: String, required: true },
  distance: { type: Number, required: true }, // in km
  estimatedDuration: { type: String, required: true }, // in minutes
  viaStops: [viaStopSchema],
  pickupPoints: [pickupDropPointSchema],
  dropPoints: [pickupDropPointSchema],
  baseFare: { type: Number, required: true }
});


routeSchema.pre('save', async function (next) {
  if (this.isNew) {
    try {
      const counterKey = 'routeId';
      console.log(`Generating new ${counterKey} for route:`);

      const counter = await Counter.findOneAndUpdate(
        { _id: counterKey },  // Query by _id
        { $inc: { seq: 1 } },
        { 
          new: true,
          upsert: true,
          setDefaultsOnInsert: true  // Ensure defaults are set on upsert
        }
      );

      this.routeId = counter.seq;
      console.log(`Assigned routeId: ${this.routeId}`);

      next();
    } catch (err) {
      console.error('Error in pre-save hook:', err);
      next(err);
    }
  } else {
    next();
  }
});


module.exports = mongoose.model('Route', routeSchema);