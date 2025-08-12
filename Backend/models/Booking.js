const mongoose = require('mongoose');
const Counter = require('./countermodel');

const seatSchema = new mongoose.Schema({
  number: { 
    type: String, 
    required: true 
  },
  type: { 
    type: String, 
    enum: ['normal', 'ladies'], 
    default: 'normal' 
  },
  gender: { 
    type: String, 
    enum: ['male', 'female', null], 
    default: null 
  }
});

const passengerDetailSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  age: { 
    type: Number 
  },
  gender: { 
    type: String, 
    enum: ['male', 'female', 'other'], 
    required: true 
  },
  mobile: { 
    type: String 
  }
});

const emergencyContactSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  relation: { 
    type: String, 
    required: true,
    enum: ['Father', 'Mother', 'Brother', 'Sister', 'Wife', 'Husband', 'Friend', 'Other']
  },
  phone: { 
    type: String, 
    required: true 
  }
});

const bookingSchema = new mongoose.Schema({
  bookingId: { 
    type: String,
    required: true,
    unique: true,
    // sparse: true
  },
  bookingDate: { 
    type: Date, 
    default: Date.now 
  },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'cancelled', 'completed', 'Pending Payment'], 
    default: 'Pending Payment' 
  },
  operator: {
    type: String,
    default: 'Travels'
  },
  busType: {
    type: String,
    required: true
  },
  passenger: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true  
  },
  schedule: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Schedule', 
    required: true 
  },
  bus: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Bus',
    required: true
  },
  route: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Route',
    required: true
  },
  departureTime: {
    type: String,
    required: true
  },
  arrivalTime: {
    type: String,
    required: true
  },
  from: {
    type: String,
    required: true
  },
  to: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  boardingPoint: {
    location: { 
      type: String, 
      required: true 
    },
    time: { 
      type: String, 
      required: true 
    },
    _id: { 
      type: mongoose.Schema.Types.ObjectId 
    }
  },
  droppingPoint: {
    location: { 
      type: String, 
      required: true 
    },
    time: { 
      type: String, 
      required: true 
    },
    _id: { 
      type: mongoose.Schema.Types.ObjectId 
    }
  },
  seats: [seatSchema],
  passengers: {
    type: Number,
    required: true,
    min: 1
  },
  passengerDetails: [passengerDetailSchema],
  contactDetails: {
    email: { 
      type: String, 
      required: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
    },
    emergencyContact: emergencyContactSchema
  },
  fare: { 
    type: Number, 
    required: true 
  },
  fareDetails: {
    baseFare: { 
      type: Number, 
      required: true 
    },
    taxes: { 
      type: Number, 
      required: true 
    },
    discount: { 
      type: Number, 
      default: 0 
    },
    total: { 
      type: Number, 
      required: true 
    }
  },
  paymentId: { 
    type: String 
  },
  rating: { 
    type: Number, 
    min: 1, 
    max: 5,
    default: 1
  },
  feedback: { 
    type: String,
    default: '' 
  }
});

// Auto-generate booking ID if not provided
// bookingSchema.pre('save', async function(next) {
//   if (!this.bookingId) {
//     try {
//       const counter = await Counter.findOneAndUpdate(
//         { _id: 'bookingId' },
//         { $inc: { seq: 1 } },
//         { new: true, upsert: true }
//       );
//       this.bookingId = `BK${counter.seq.toString().padStart(8, '0')}`;
//       next();
//     } catch (err) {
//       next(err);
//     }
//   } else {
//     next();
//   }
// });

module.exports = mongoose.model('Booking', bookingSchema);