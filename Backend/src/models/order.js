const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Order",
  new mongoose.Schema({
    symbol: String,
    side: { type: String, enum: ["BUY", "SELL"] },
    orderType: { type: String, enum: ["MARKET", "LIMIT"] },
    quantity: Number,
    price: Number,
    status: {
      type: String,
      enum: ["NEW", "PLACED", "EXECUTED", "CANCELLED"],
      default: "NEW"
    }
  }, { timestamps: true })
);
