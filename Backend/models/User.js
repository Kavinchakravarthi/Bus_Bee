// models/user.model.js
const mongoose = require('mongoose');
const Counter = require('./countermodel');

const emergencyContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  relation: { type: String, required: true },
  phone: { type: String, required: true }
});

const timingSchema = new mongoose.Schema({
  start: { type: String, required: true },
  end: { type: String, required: true }
});

const userSchema = new mongoose.Schema({
  // Auto-increment fields
  driverId: { type: Number, unique: true, sparse: true },
  passengerId: { type: Number, unique: true, sparse: true },

  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  gender: { type: String, enum: ['male', 'female', 'other'], required: true },
  address: { type: String },
  registeredDate: { type: Date, default: Date.now },
  isBlocked: { type: Boolean, default: false },
  emergencyContact: emergencyContactSchema,

  licenseNumber: { type: String },
  experience: { type: Number },
  status: { type: String, enum: ['active', 'on-leave'] },
  weekdayTimings: [timingSchema],
  weekendTimings: [timingSchema],
  rating: { type: Number, min: 0, max: 5 },

  role: { type: String, enum: ['driver', 'passenger'], required: true }
});

// 🔁 Pre-save hook
userSchema.pre('save', async function (next) {
  if (this.isNew) {
    try {
      const counterKey = this.role === 'driver' ? 'driverId' : 'passengerId';
      console.log(`Generating new ${counterKey} for user:`, this.name);

      const counter = await Counter.findOneAndUpdate(
        { _id: counterKey },  // Query by _id
        { $inc: { seq: 1 } },
        { 
          new: true,
          upsert: true,
          setDefaultsOnInsert: true  // Ensure defaults are set on upsert
        }
      );

      if (counterKey === 'driverId') {
        this.driverId = counter.seq;
        console.log(`Assigned driverId: ${this.driverId}`);
      } else {
        this.passengerId = counter.seq;
        console.log(`Assigned passengerId: ${this.passengerId}`);
      }

      next();
    } catch (err) {
      console.error('Error in pre-save hook:', err);
      next(err);
    }
  } else {
    next();
  }
}); 

module.exports = mongoose.model('User', userSchema);
