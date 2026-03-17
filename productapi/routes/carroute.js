const express = require('express');
const router = express.Router();

const {
  createCar,
  getAllCars,
  getCarByID,
  updateCar,
  deleteCar,
} = require('../controllers/carcontroller');

router.post('/createcar', createCar);
router.get('/getallcars', getAllCars);
router.get('/getcar/:carId', getCarByID);
router.put('/updcar/:carId', updateCar);
router.delete('/delcar/:carId', deleteCar);

module.exports = router;
