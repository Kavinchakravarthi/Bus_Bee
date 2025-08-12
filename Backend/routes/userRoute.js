const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Passengers
router.get('/passengers', userController.getAllPassengers);
router.get('/passengers/:id', userController.getPassengerById);
router.put('/passengers/:id/toggle-block', userController.toggleBlockPassenger);


//For Passengers data insertion initially
router.post('/passengers', userController.createPassenger);
router.put('/passengers/:id', userController.updatePassenger);

// Drivers
router.get('/drivers', userController.getAllDrivers);
router.get('/drivers/:id', userController.getDriverById);
router.post('/drivers', userController.createDriver);
router.put('/drivers/:id', userController.updateDriver);
router.delete('/drivers/:id', userController.deleteDriver);

module.exports = router; 