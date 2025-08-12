const User = require('../models/User');
const Booking = require('../models/Booking');

// Get all passengers
exports.getAllPassengers = async (req, res) => {
  try {
    const passengers = await User.find({ role: 'passenger' });
    res.json(passengers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Get all drivers
exports.getAllDrivers = async (req, res) => {
  try {
    const drivers = await User.find({ role: 'driver' });
    res.json(drivers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Get passenger by ID
exports.getPassengerById = async (req, res) => {
  try {
    const passenger = await User.findOne({ passengerId: req.params.id });
    if (!passenger || passenger.role !== 'passenger') {
      return res.status(404).json({ message: 'Passenger not found' });
    }
    
    const bookings = await Booking.find({ passenger: passenger.passengerId })
      .populate('schedule');
    
    res.json({
      ...passenger.toObject(),
      bookings
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get driver by ID
exports.getDriverById = async (req, res) => {
  try {
    const driver = await User.findOne({ driverId: req.params.id })
      .populate('schedules');
    
    if (!driver || driver.role !== 'driver') {
      return res.status(404).json({ message: 'Driver not found' });
    }
    
    res.json(driver);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create driver
exports.createDriver = async (req, res) => {
  try {
    console.log('Driver request body:', req.body);
    const {
      name,
      email,
      // password, // In production, hash this!
      phone,
      gender,
      licenseNumber,
      experience,
      address,
      status,
      emergencyContact,
      weekdayTimings,
      weekendTimings,
      rating
    } = req.body;

    const driver = new User({
      name,
      email,
      phone,
      gender,
      address,
      licenseNumber,
      experience,
      status: status || 'active',
      emergencyContact,          // { name, relation, phone }
      weekdayTimings,           // Array of { start, end }
      weekendTimings,           // Array of { start, end }
      rating,
      role: 'driver'
    });

    const newDriver = await driver.save();
    res.status(201).json(newDriver);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// Update driver
exports.updateDriver = async (req, res) => {
  try {
    const driver = await User.findOne({ driverId: req.params.id });
    console.log('Update Driver request body:', req.body);
    if (!driver || driver.role !== 'driver') {
      return res.status(404).json({ message: 'Driver not found' });
    }
    
    // Update fields
    driver.name = req.body.name || driver.name;
    driver.email = req.body.email || driver.email;
    driver.phone = req.body.phone || driver.phone;
    driver.gender = req.body.gender || driver.gender;
    driver.licenseNumber = req.body.licenseNumber || driver.licenseNumber;
    driver.experience = req.body.experience || driver.experience;
    driver.address = req.body.address || driver.address;
    driver.status = req.body.status || driver.status;
    driver.weekdayTimings = req.body.weekdayTimings || driver.weekdayTimings;
    driver.weekendTimings = req.body.weekendTimings || driver.weekendTimings;
    
    if (req.body.emergencyContact) {
      driver.emergencyContact = {
        name: req.body.emergencyContact.name || driver.emergencyContact.name,
        relation: req.body.emergencyContact.relation || driver.emergencyContact.relation,
        phone: req.body.emergencyContact.phone || driver.emergencyContact.phone
      };
    }
    
    const updatedDriver = await driver.save();
    res.json(updatedDriver);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete driver
exports.deleteDriver = async (req, res) => {
  try {
    const driver = await User.findOne({ driverId: req.params.id });

    if (!driver || driver.role !== 'driver') {
      return res.status(404).json({ message: 'Driver not found' });
    }

    await User.deleteOne({ driverId: req.params.id });
    res.json({ message: 'Driver deleted successfully' });

  } catch (err) {
    console.error('Error deleting driver:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};


// Toggle passenger block status
exports.toggleBlockPassenger = async (req, res) => {
  try {
    const passenger = await User.findOne({ passengerId: req.params.id });
    if (!passenger || passenger.role !== 'passenger') {
      return res.status(404).json({ message: 'Passenger not found' });
    }
    
    passenger.isBlocked = !passenger.isBlocked;
    const updatedPassenger = await passenger.save();
    console.log(updatedPassenger)
    // res.json(updatedPassenger);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


//For Passengers data insertion initially
// Create passenger
exports.createPassenger = async (req, res) => {
  try {
    console.log('Passenger request body:', req.body);
    const {
      name,
      email,
      phone,
      gender,
      address,
      emergencyContact,
    } = req.body;

    const passenger = new User({
      name,
      email,
      phone,
      gender,
      address,
      emergencyContact,  // { name, relation, phone }
      role: 'passenger'
    });

    const newPassenger = await passenger.save();
    res.status(201).json(newPassenger);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// Update passenger
exports.updatePassenger = async (req, res) => {
  try {
    const passenger = await User.findOne({ passengerId: req.params.id });
    console.log('Update Passenger request body:', req.body);
    
    if (!passenger || passenger.role !== 'passenger') {
      return res.status(404).json({ message: 'Passenger not found' });
    }

    // Update fields
    passenger.name = req.body.name || passenger.name;
    passenger.email = req.body.email || passenger.email;
    passenger.phone = req.body.phone || passenger.phone;
    passenger.gender = req.body.gender || passenger.gender;
    passenger.address = req.body.address || passenger.address;


    if (req.body.emergencyContact) {
      passenger.emergencyContact = {
        name: req.body.emergencyContact.name || passenger.emergencyContact.name,
        relation: req.body.emergencyContact.relation || passenger.emergencyContact.relation,
        phone: req.body.emergencyContact.phone || passenger.emergencyContact.phone
      };
    }

    const updatedPassenger = await passenger.save();
    res.json(updatedPassenger);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
