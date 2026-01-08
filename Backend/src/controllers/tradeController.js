const Trade = require("../models/trade");
exports.getTrades = async (req, res) => {
  const trades = await Trade.find();
  res.json(trades);
};
