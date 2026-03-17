const mongoose = require('mongoose');
require('dotenv').config();

exports.dbconnect = () => {
  const uri = process.env.dburl || 'mongodb://127.0.0.1:27017/productdb';

  mongoose
    .connect(uri)
    .then(() => {
      console.log('MongoDB connection succeeded!');
    })
    .catch((err) => {
      console.log('Error in DB connection');
      console.error(err.message);
      process.exit(1);
    });
};


