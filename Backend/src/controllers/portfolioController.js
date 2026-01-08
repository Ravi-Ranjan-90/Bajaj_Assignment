const Portfolio = require("../models/portfolios");
const Instrument = require("../models/instrument");

exports.getPortfolio = async (req, res) => {
  const holdings = await Portfolio.find();
  const result = [];
  for (let h of holdings) {
    const instrument = await Instrument.findOne({ symbol: h.symbol });
    result.push({
      symbol: h.symbol,
      quantity: h.quantity,
      averagePrice: h.averagePrice,
      currentValue: h.quantity * instrument.lastTradedPrice
    });
  }

  res.json(result);
};
