const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Trade",
  new mongoose.Schema({
    orderId: mongoose.Schema.Types.ObjectId,
    symbol: String,
    quantity: Number,
    price: Number,
    side: String
  }, { timestamps: true })
);
