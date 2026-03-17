const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    carId: { type: Number, required: true, unique: true },
    brand: {
      type: String,
      required: [true, 'Brand should not be left blank'],
    },
    model: {
      type: String,
      required: [true, 'Model should not be left blank'],
    },
    year: {
      type: Number,
      required: [true, 'Year should not be left blank'],
    },
    price: {
      type: Number,
      required: [true, 'Price should not be left blank'],
    },
    description: {
      type: String,
      required: [true, 'Description should not be left blank'],
    },
    // showroom availability status for the car
    availability: {
      type: String,
      enum: ['Available', 'Booked', 'Sold', 'Out of service'],
      default: 'Available',
    },
    registered_on: {
      type: Date,
      default: new Date(),
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Car', carSchema);
