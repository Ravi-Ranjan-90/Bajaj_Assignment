const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Instrument",
  new mongoose.Schema({
    symbol: String,
    exchange: String,
    instrumentType: String,
    lastTradedPrice: Number
  })
);
