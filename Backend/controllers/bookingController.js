const Booking = require('../models/Booking');
const Route = require('../models/Route');
const Schedule = require('../models/Schedule');
const User = require('../models/User');
const Bus = require('../models/Bus')
const mongoose = require('mongoose')
const nodemailer = require("nodemailer");
const dotenv = require('dotenv')

dotenv.config()


const nodefromemail = process.env.NODEFROMEMAIL;
const nodepassword = process.env.NODEPASSWORD;

// Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('passenger')
      .populate('schedule');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get booking by ID
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('passenger')
      .populate('schedule');
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// In your booking controller
exports.getBookingsByPassengerId = async (req, res) => {
  try {
    // First find the user by email
    const passenger = await User.findOne({ email: req.params.id });
    
    if (!passenger) {
      return res.status(404).json({ message: 'Passenger not found' });
    }

    // Then find bookings by passenger ID
    const bookings = await Booking.find({ passenger: passenger._id })
      .populate('passenger')
      .populate('schedule');

    res.json(bookings);
  } catch (err) {
    console.error('Error fetching bookings:', err);
    res.status(500).json({ message: err.message });
  }
};

// In your booking controller
exports.getBookingsByPassengerEmail = async (req, res) => {
  try {
    // 1. Find the passenger by email
    const passenger = await User.findOne({ email: req.params.email });
    
    if (!passenger) {
      return res.status(404).json({ message: 'Passenger not found' });
    }

    // 2. Find all bookings for this passenger
    const bookings = await Booking.find({ passenger: passenger._id })
      .populate('passenger')
      .populate('schedule')
      .exec();

    if (!bookings || bookings.length === 0) {
      return res.status(200).json([]); // Return empty array if no bookings
    }

    res.json(bookings);
  } catch (err) {
    console.error('Error fetching bookings:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.createBooking = async (req, res) => {
   const bookingRequest = req.body; // Extract the body from request
  console.log('Incoming booking request:', bookingRequest);
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 1. Validate required fields
    const requiredFields = [
      'schedule', 'bus', 'route', 'seats',
      'boardingPoint', 'droppingPoint', 'fareDetails',
      'passengerDetails', 'contactDetails',
      'departureTime', 'arrivalTime', 'from', 'to', 'date'
    ];

    for (const field of requiredFields) {
      if (!bookingRequest[field]) {
        throw new Error(`${field} is required`);
      }
    }

    // Validate passengerDetails array
    if (!Array.isArray(bookingRequest.passengerDetails)) {
      throw new Error('passengerDetails must be an array');
    }
    if (bookingRequest.passengerDetails.length === 0) {
      throw new Error('At least one passenger is required');
    }

    // 2. Handle passenger (existing or new)
    let passenger;
    if (bookingRequest.contactDetails.email) {
      passenger = await User.findOne({email:bookingRequest.contactDetails.email}).session(session);
      if (passenger) {
        
      }
     else {
      // Validate passenger details before creating new passenger
      const primaryPassenger = bookingRequest.passengerDetails[0];
      if (!primaryPassenger || !primaryPassenger.name || !primaryPassenger.gender) {
        throw new Error('Primary passenger details incomplete');
      }

      const passengerData = {
        name: primaryPassenger.name,
        email: bookingRequest.contactDetails.email,
        phone: primaryPassenger.mobile || '',
        gender: primaryPassenger.gender,
        emergencyContact: {
          name: bookingRequest.contactDetails.emergencyContact?.name || '',
          relation: bookingRequest.contactDetails.emergencyContact?.relation || 'Other',
          phone: bookingRequest.contactDetails.emergencyContact?.phone || ''
        },
        role: 'passenger'
      };

      const existingPassenger = await User.findOne({ email: passengerData.email }).session(session);
      passenger = existingPassenger || await new User(passengerData).save({ session });
    }
  }

    // 3. Check seat availability
    const schedule = await Schedule.findById(bookingRequest.schedule).session(session);
    if (!schedule) {
      throw new Error('Schedule not found');
    }

    const requestedSeats = bookingRequest.seats.map(seat => seat.number);
    const unavailableSeats = requestedSeats.filter(seatNumber => 
      schedule.bookedSeats?.includes(seatNumber)
    );

    if (unavailableSeats.length > 0) {
      throw new Error(`Seats ${unavailableSeats.join(', ')} are already booked`);
    }

    // 4. Create the booking document
    const bookingData = {
      bookingId: 'BK' + Math.random().toString(36).substr(2, 8).toUpperCase(),
      passenger: passenger._id,
      schedule: bookingRequest.schedule,
      bus: bookingRequest.bus,
      route: bookingRequest.route,
      seats: bookingRequest.seats.map(seat => ({
        number: seat.number,
        type: seat.type || 'normal',
        gender: seat.gender || null
      })),
      passengerDetails: bookingRequest.passengerDetails.map(p => ({
        name: p.name,
        age: p.age,
        gender: p.gender,
        mobile: p.mobile
      })),
      contactDetails: {
        email: bookingRequest.contactDetails.email,
        emergencyContact: bookingRequest.contactDetails.emergencyContact
      },
      boardingPoint: bookingRequest.boardingPoint,
      droppingPoint: bookingRequest.droppingPoint,
      fare: bookingRequest.fareDetails.total,
      fareDetails: bookingRequest.fareDetails,
      departureTime: bookingRequest.departureTime,
      arrivalTime: bookingRequest.arrivalTime,
      operator: bookingRequest.operator || 'Travels',
      busType: bookingRequest.busType || 'AC Sleeper',
      from: bookingRequest.from,
      to: bookingRequest.to,
      date: bookingRequest.date,
      passengers: bookingRequest.passengerDetails.length,
      status: bookingRequest.status || 'Pending Payment'
    };

    const newBooking = new Booking(bookingData);
    const savedBooking = await newBooking.save({ session });

    // 5. Update schedule with booked seats
    await Schedule.findByIdAndUpdate(
      bookingRequest.schedule,
      { $addToSet: { bookedSeats: { $each: requestedSeats } } },
      { session }
    );

    var transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: nodefromemail,
        pass: nodepassword,
      }
    });
    
    var mailOptions = {
  from: nodefromemail,
  to: bookingRequest.contactDetails.email,
  subject: `Bus Ticket - ${bookingRequest.from} to ${bookingRequest.to} on ${bookingRequest.date}`,
  text: `Dear Passenger,

Thank you for booking with us! Here are your journey details:

Booking ID: BK${newBooking.bookingId}
Route: ${bookingRequest.from} to ${bookingRequest.to}
Date: ${bookingRequest.date}
Departure: ${bookingRequest.departureTime}
Arrival: ${bookingRequest.arrivalTime}
Bus Type: ${bookingRequest.busType || 'AC Sleeper'}
Operator: ${bookingRequest.operator || 'Travels'}

Passenger Details:
${bookingRequest.passengerDetails.map(p => `- ${p.name} (${p.age} years, ${p.gender})`).join('\n')}

Seat Numbers: 
${bookingRequest.seats.map(seat => `- ${seat.number} (${seat.type})`).join('\n')}

Boarding Point: ${newBooking.boardingPoint}
Dropping Point: ${newBooking.droppingPoint}

Fare Details:
Total Fare: ₹${bookingRequest.fareDetails.total}
Base Fare: ₹${bookingRequest.fareDetails.baseFare}
Taxes: ₹${bookingRequest.fareDetails.taxes || 0}
Discount: ₹${bookingRequest.fareDetails.discount || 0}

Contact Information:
Email: ${bookingRequest.contactDetails.email}
Emergency Contact: 
  ${bookingRequest.contactDetails.emergencyContact?.name || ''} - ${bookingRequest.contactDetails.emergencyContact?.relation || 'Other'} (phone: ${bookingRequest.contactDetails.emergencyContact?.phone || ''})

Current Status: ${bookingRequest.status || 'Pending Payment'}

Please carry a valid ID proof for verification during boarding.
We wish you a pleasant journey!

Best regards,
BusBee Team`,
};
    
    transporter.sendMail(mailOptions, function(error, info){
      if (error) {
        console.log(error);
      } else {
        console.log('Email sent: ' + info.response);
   
      }
    });

    await session.commitTransaction();
    session.endSession();

    res.send( {
      success: true,
      booking: savedBooking,
      passengerid:savedBooking.passenger,
      email:bookingRequest.contactDetails.email,
      message: 'Booking created successfully'
    });

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    
    console.error('Booking creation failed:', error);
    res.send( {
      success: false,
      message: error.message || 'Failed to create booking',
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// Update booking
exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    if (req.body.status) {
      booking.status = req.body.status;
    }
    
    if (req.body.rating) {
      booking.rating = req.body.rating;
    }
    
    if (req.body.feedback) {
      booking.feedback = req.body.feedback;
    }
    
    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Cancel booking
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({bookingId:req.params.id});
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking already cancelled' });
    }
    
    booking.status = 'cancelled';
    await booking.save();
    
    // Increase available seats
    const schedule = await Schedule.findById(booking.schedule);
    if (schedule) {
      schedule.availableSeats += 1;
      await schedule.save();
    }
    
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete booking
exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    // Increase available seats if booking wasn't cancelled
    if (booking.status !== 'cancelled') {
      const schedule = await Schedule.findById(booking.schedule);
      if (schedule) {
        schedule.availableSeats += 1;
        await schedule.save();
      }
    }
    
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get bookings by passenger ID
exports.getBookingsByPassengerId = async (req, res) => {
  try {
    const passenger = await User.findById(req.params.id);
    if (!passenger || passenger.role !== 'passenger') {
      return res.status(404).json({ message: 'Passenger not found' });
    }
    
    const bookings = await Booking.find({ passenger: passenger._id })
      .populate('schedule');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}; 