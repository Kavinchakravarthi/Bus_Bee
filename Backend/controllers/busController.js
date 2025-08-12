const Bus = require('../models/Bus');

// Get all buses
exports.getAllBuses = async (req, res) => {
  try {
    const buses = await Bus.find();
    res.json(buses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get bus by custom `id` (auto-incremented)
exports.getBusById = async (req, res) => {
  try {
    const bus = await Bus.findOne({ id: parseInt(req.params.id) });
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }
    res.json(bus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create new bus (auto-increment handled in schema)
exports.createBus = async (req, res) => {
  try {
     console.log('Create request body:', req.body); 
    const {
      registrationNumber,
      type,
      capacity,
      berthStructure,
      amenities,
      status,
      lastServiceDate,
      nextServiceDate,
      maintenanceHistory
    } = req.body;

    const bus = new Bus({
      registrationNumber,
      type,
      capacity,
      berthStructure,
      amenities: amenities || [],
      status: status || 'active',
      lastServiceDate,
      nextServiceDate,
      maintenanceHistory: maintenanceHistory || []
    });

    const newBus = await bus.save();
    res.status(201).json(newBus);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update bus by `id`
exports.updateBus = async (req, res) => {
  try {
    console.log('Update request received. ID:', req.params.id, 'Body:', req.body);
    const bus = await Bus.findOne({ id: parseInt(req.params.id)});
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }

    const {
      registrationNumber,
      type,
      capacity,
      berthStructure,
      amenities,
      status,
      lastServiceDate,
      nextServiceDate
    } = req.body;

    bus.registrationNumber = registrationNumber || bus.registrationNumber;
    bus.type = type || bus.type;
    bus.capacity = capacity || bus.capacity;
    bus.berthStructure = berthStructure || bus.berthStructure;
    bus.amenities = amenities || bus.amenities;
    bus.status = status || bus.status;
    bus.lastServiceDate = lastServiceDate || bus.lastServiceDate;
    bus.nextServiceDate = nextServiceDate || bus.nextServiceDate;

    const updatedBus = await bus.save();
    console.log('Bus updated:', updatedBus);
    res.json(updatedBus);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete bus by `id`
exports.deleteBus = async (req, res) => {
  try {
     console.log('Delete request for ID:', req.params.id);
    const bus = await Bus.findOne({ id: parseInt(req.params.id) });
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }

    await bus.deleteOne({ id: parseInt(req.params.id) });
    res.json({ message: 'Bus deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add maintenance record to a bus by `id`
exports.addMaintenanceRecord = async (req, res) => {
  try {
    const bus = await Bus.findOne({ id: parseInt(req.params.id) });
    if (!bus) return res.status(404).json({ message: 'Bus not found' });

    const { date, type, mileage, cost, technician, description } = req.body;
    
    // Convert date string to Date object
    const record = {
      date: new Date(date),
      type,
      mileage: Number(mileage),
      cost: Number(cost),
      technician,
      description
    };

    bus.maintenanceHistory.push(record);
    const updatedBus = await bus.save();
    res.json(updatedBus);
  } catch (err) {
    res.status(400).json({ 
      message: err.message,
      errors: err.errors // Mongoose validation errors
    });
  }
};

exports.removeMaintenanceRecord = async (req, res) => {
  try {
    const bus = await Bus.findOne({ id: parseInt(req.params.id) });
    if (!bus) return res.status(404).json({ message: 'Bus not found' });

    // Get index from query params instead of body
    const index = parseInt(req.query.index);
    
    if (isNaN(index) || index < 0 || index >= bus.maintenanceHistory.length) {
      return res.status(400).json({ message: 'Invalid maintenance record index' });
    }

    bus.maintenanceHistory.splice(index, 1);
    const updatedBus = await bus.save();
    res.json(updatedBus);
  } catch (err) {
    res.status(500).json({ 
      message: err.message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }
};
