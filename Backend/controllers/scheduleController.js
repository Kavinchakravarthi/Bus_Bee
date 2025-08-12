const Schedule = require('../models/Schedule');
const Bus = require('../models/Bus');
const Route = require('../models/Route');
const User = require('../models/User');

// Get all schedules
exports.getAllSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate('route')
      .populate('bus')
      .populate('driver');
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}; 

// Get schedule by ID
exports.getScheduleById = async (req, res) => {
  try {
    const schedule = await Schedule.findOne({ _id: req.params.id })
      .populate('route')
      .populate('bus')
      .populate('driver');
    
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create schedule
exports.createSchedule = async (req, res) => {
  try {
    console.log('[Received frontend data]', req.body);

    const {
      from, to, distance,
      pickupPoints, dropPoints, viaStops,
      baseFare,
      busId, driverId, departureDate, departureTime,
      arrivalDate, arrivalTime, status
    } = req.body;

    // Fetch bus by number ID and get _id
    const bus = await Bus.findOne({ id: busId });
    if (!bus) return res.status(404).json({ message: 'Bus not found' });

    // Fetch driver by driverId and get _id
    const driver = await User.findOne({ driverId: driverId });
    if (!driver || driver.role !== 'driver') {
      return res.status(404).json({ message: 'Driver not found or not a driver' });
    }

    
let today = new Date().toISOString().split('T')[0]; // "2025-07-29"
let departure = new Date(`${today}T${departureTime}:00`);
let arrival = new Date(`${today}T${arrivalTime}:00`);

let estimatedDurationInMinutes = (arrival.getTime() - departure.getTime()) / (1000 * 60);
console.log('estimatedDuration (in minutes):', estimatedDurationInMinutes);

// If you want it in hours and minutes:
let hours = Math.floor(estimatedDurationInMinutes / 60);
let minutes = estimatedDurationInMinutes % 60;
estimatedDuration = `${hours} hr ${minutes} min`
console.log(`estimatedDuration: ${hours} hr ${minutes} min`);

    const route = new Route({
      from,
      to,
      distance,
      estimatedDuration,
      pickupPoints,
      dropPoints,
      viaStops,
      baseFare
    });

    const savedRoute = await route.save();

    const schedule = new Schedule({
      route: savedRoute._id, // ✅ use _id
      bus: bus._id,           // ✅ use _id
      driver: driver._id,     // ✅ use _id
      departureDate,
      departureTime,
      arrivalDate,
      arrivalTime,
      status,
      bookedSeats:[]
    });

    const newSchedule = await schedule.save();
    res.status(201).json({ route: savedRoute, schedule: newSchedule });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateSchedule = async (req, res) => {
  try {
    console.log('[Update Request]', req.body);

    const schedule = await Schedule.findOne({ scheduleId: req.params.id }); 
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    const {
      from, to, distance,
      pickupPoints, dropPoints, viaStops,
      baseFare,
      busId, driverId,
      departureDate, departureTime,
      arrivalDate, arrivalTime,
      status
    } = req.body;

    // Update Route
    if (schedule.route) {
      const route = await Route.findById(schedule.route);
      if (route) {
        route.from = from || route.from;
        route.to = to || route.to;
        route.distance = distance || route.distance;
        route.pickupPoints = pickupPoints || route.pickupPoints;
        route.dropPoints = dropPoints || route.dropPoints;
        route.viaStops = viaStops || route.viaStops;
        route.baseFare = baseFare || route.baseFare;
        await route.save();
      }
    }

    // Update Bus
    if (busId) {
      const bus = await Bus.findOne({ id: busId });
      if (!bus) {
        return res.status(404).json({ message: 'Bus not found' });
      }
      schedule.bus = bus._id; // use _id
    }

    // Update Driver
    if (driverId) {
      const driver = await User.findOne({ driverId });
      if (!driver || driver.role !== 'driver') {
        return res.status(404).json({ message: 'Driver not found or not a driver' });
      }
      schedule.driver = driver._id; // use _id
    }

    // Update remaining schedule fields
    schedule.departureDate = departureDate || schedule.departureDate;
    schedule.departureTime = departureTime || schedule.departureTime;
    schedule.arrivalDate = arrivalDate || schedule.arrivalDate;
    schedule.arrivalTime = arrivalTime || schedule.arrivalTime;
    schedule.status = status || schedule.status;

    const updatedSchedule = await schedule.save();

    res.json({ message: 'Schedule updated successfully', schedule: updatedSchedule });

  } catch (err) {
    console.error('[Update Error]', err.message);
    res.status(400).json({ message: err.message });
  }
};

// Delete schedule and corresponding route
exports.deleteSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.findOne({ scheduleId: req.params.id });
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    // Delete associated route
    await Route.findByIdAndDelete(schedule.route);

    // Delete schedule
    await Schedule.findByIdAndDelete(schedule._id);

    res.json({ message: 'Schedule and corresponding route deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
