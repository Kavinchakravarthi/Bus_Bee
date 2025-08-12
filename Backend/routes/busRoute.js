const express = require('express');
const router = express.Router();
const busController = require('../controllers/busController');

router.get('/', busController.getAllBuses);
router.get('/:id', busController.getBusById);
router.post('/', busController.createBus);
router.put('/:id', busController.updateBus);
router.delete('/:id', busController.deleteBus);
router.post('/:id/maintenance', busController.addMaintenanceRecord);
router.delete('/:id/maintenance', busController.removeMaintenanceRecord);


module.exports = router; 