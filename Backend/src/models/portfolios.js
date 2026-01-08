const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Portfolio",
  new mongoose.Schema({
    symbol: String,
    quantity: Number,
    averagePrice: Number
  })
);
