const mongoose = require('mongoose');
const Counter = require('./countermodel');

const scheduleSchema = new mongoose.Schema({
    scheduleId : { 
    type: Number,
    unique: true,
    sparse: true
  },
  route: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Route', 
    required: true 
  }, 
  bus: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Bus', 
    required: true 
  }, 
  driver: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  departureDate: { type: Date, required: true },
  departureTime: { type: String, required: true },
  arrivalDate: { type: Date, required: true },
  arrivalTime: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['scheduled', 'departed', 'arrived', 'cancelled'], 
    default: 'scheduled' 
  },
  bookedSeats:[]
});

scheduleSchema.pre('save', async function (next) {
  if (this.isNew) {
    try {
      const counterKey = 'scheduleId';
      console.log(`Generating new ${counterKey} for schedule:`);

      const counter = await Counter.findOneAndUpdate(
        { _id: counterKey },  // Query by _id
        { $inc: { seq: 1 } },
        { 
          new: true,
          upsert: true,
          setDefaultsOnInsert: true  // Ensure defaults are set on upsert
        }
      );

      this.scheduleId = counter.seq;
      console.log(`Assigned scheduleId: ${this.scheduleId}`);

      next();
    } catch (err) {
      console.error('Error in pre-save hook:', err);
      next(err);
    }
  } else {
    next();
  }
});




module.exports = mongoose.model('Schedule', scheduleSchema);