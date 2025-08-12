const Route = require('../models/Route');

// Get all routes
exports.getAllRoutes = async (req, res) => {
  try {
    const routes = await Route.find();
    res.json(routes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get route by ID
exports.getRouteById = async (req, res) => {
  try {
    const route = await Route.findOne({ routeId: req.params.id });
    if (!route) {
      return res.status(404).json({ message: 'Route not found' });
    }
    res.json(route);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create route
exports.createRoute = async (req, res) => {
  try {
    const { name, from, to, distance, estimatedDuration, viaStops, pickupPoints, dropPoints, baseFare } = req.body;
    
    const route = new Route({
      name,
      from,
      to,
      distance,
      estimatedDuration,
      viaStops: viaStops || [],
      pickupPoints: pickupPoints || [],
      dropPoints: dropPoints || [],
      baseFare
    });
    
    const newRoute = await route.save();
    res.status(201).json(newRoute);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update route
exports.updateRoute = async (req, res) => {
  try {
    const route = await Route.findOne({ routeId: req.params.id });
    if (!route) {
      return res.status(404).json({ message: 'Route not found' });
    }
    
    route.name = req.body.name || route.name;
    route.from = req.body.from || route.from;
    route.to = req.body.to || route.to;
    route.distance = req.body.distance || route.distance;
    route.estimatedDuration = req.body.estimatedDuration || route.estimatedDuration;
    route.viaStops = req.body.viaStops || route.viaStops;
    route.pickupPoints = req.body.pickupPoints || route.pickupPoints;
    route.dropPoints = req.body.dropPoints || route.dropPoints;
    route.baseFare = req.body.baseFare || route.baseFare;
    
    const updatedRoute = await route.save();
    res.json(updatedRoute);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete route
exports.deleteRoute = async (req, res) => {
  try {
    const route = await Route.findOne({ routeId: req.params.id });
    if (!route) {
      return res.status(404).json({ message: 'Route not found' });
    }
    
    await route.remove();
    res.json({ message: 'Route deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};