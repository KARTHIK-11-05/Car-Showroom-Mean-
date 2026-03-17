const Car = require('../models/car');

// Create a new car - /api/v1/createcar
exports.createCar = async (req, res) => {
  try {
    const { carId, brand, model, year, price, description, availability } = req.body;
    
    if (!carId || !brand || !model || !year || !price || !description) {
      return res.status(400).json({
        success: false,
        message: 'All properties required (carId, brand, model, year, price, description) should not be null!',
      });
    }

    // Check car code is exists or not
    const existsCar = await Car.findOne({ carId });
    if (existsCar) {
      return res.status(400).json({
        success: false,
        message: 'Car ID should not be duplicate, try again',
      });
    }

    // Create a new car
    const result = await Car.create({
      carId,
      brand,
      model,
      year,
      price,
      description,
      availability: availability || 'Available'
    });

    if (result) {
      return res.status(200).json({
        success: true,
        car: result,
        message: 'New car created successfully',
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all cars - /api/v1/getallcars
exports.getAllCars = async (req, res) => {
  try {
    const cars = await Car.find();
    return res.status(200).json({
      success: true,
      cars: cars,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get car - /api/v1/getcar/:carId
exports.getCarByID = async (req, res) => {
  const carId = req.params.carId;
  try {
    const car = await Car.findOne({ carId: carId });
    if (car) {
      return res.status(200).json({
        success: true,
        car: car,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: `Car ID: ${carId} does not exist, try again`,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update car - /api/v1/updcar/:carId
exports.updateCar = async (req, res) => {
  try {
    const searchCar = await Car.findOne({ carId: req.params.carId });
    if (searchCar) {
      const updrec = await Car.updateOne(
        { carId: req.params.carId },
        {
          $set: {
            brand: req.body.brand,
            model: req.body.model,
            year: req.body.year,
            price: req.body.price,
            description: req.body.description,
            availability: req.body.availability
          },
        }
      );

      if (updrec) {
        return res.status(200).json({
          success: true,
          message: 'Car updated successfully!',
        });
      } else {
        return res.status(400).json({
          success: false,
          message: 'Error in Update operation!',
        });
      }
    } else {
      return res.status(404).json({
        success: false,
        message: 'Car ID does not exist!, try again',
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete car - /api/v1/delcar/:carId
exports.deleteCar = async (req, res) => {
  const carId = req.params.carId;
  try {
    const car = await Car.findOneAndDelete({ carId: carId });
    if(car) {
      return res.status(200).json({
        success: true,
        message: 'Car deleted successfully!',
      });
    } else {
      return res.status(404).json({
        success: false,
        message: 'Car not found!',
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
