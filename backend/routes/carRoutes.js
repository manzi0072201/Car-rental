const express = require('express');
const router = express.Router();
const carController = require('../controller/carController');

// GET all cars
router.get('/', carController.getAllCars);

// POST a new car (Admin only ideally, but keeping open for now)
router.post('/', carController.addCars);

// GET a single car by ID
router.get('/:id', carController.getCarById);

// UPDATE a car
router.put('/:id', carController.updateCars);

// DELETE a car
router.delete('/:id', carController.deleteCars);

module.exports = router;
