const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const authroute = require('./routes/authroute')
const contentroute = require('./routes/contentroute')

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Serve static files from public directory
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Database connection
const mongousername = process.env.MONGO_USERNAME;
const mongopassword = process.env.MONGO_PASSWORD;
const mongodbname = process.env.MONGO_DBNAME || 'busbooking';

mongoose.connect(`mongodb+srv://${mongousername}:${mongopassword}@cluster0.jzerybf.mongodb.net/${mongodbname}`)
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));
 
// Routes
app.use('/auth',authroute)
app.use('/api/content', contentroute)
app.use('/api/users', require('./routes/userRoute'));
app.use('/api/buses', require('./routes/busRoute'));
app.use('/api/routes', require('./routes/routeRoute'));
app.use('/api/schedules', require('./routes/scheduleRoute'));
app.use('/api/bookings', require('./routes/bookingRoute'));
 
// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something broke!' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});