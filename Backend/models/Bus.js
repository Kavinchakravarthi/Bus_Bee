const mongoose = require('mongoose');
const AutoIncrement = require('mongoose-sequence')(mongoose);

const amenitySchema = new mongoose.Schema({
  id: Number,
  name: String
});

const maintenanceRecordSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  type: { 
    type: String, 
    required: true,
    enum: ['Routine Check', 'Repair', 'Overhaul', 'Other'],
    default: 'Routine Check'
  },
  mileage: { type: Number, required: true, min: 0 },
  cost: { type: Number, required: true, min: 0 },
  technician: { type: String, required: true, minlength: 2 },
  description: { type: String, required: true, minlength: 5 }
});


const busSchema = new mongoose.Schema({
  id: Number, // auto-incremented
  registrationNumber: { type: String, required: true, unique: true },
  type: { type: String, required: true },
  capacity: { type: Number, required: true },
  berthStructure: String,
  amenities: [amenitySchema],
  status: {
    type: String,
    enum: ['active', 'maintenance', 'inactive'],
    default: 'active'
  },
  lastServiceDate: Date,
  nextServiceDate: Date,
  maintenanceHistory: [maintenanceRecordSchema]
});

// Attach the auto-increment plugin
busSchema.plugin(AutoIncrement, { inc_field: 'id' });

module.exports = mongoose.model('Bus', busSchema);
