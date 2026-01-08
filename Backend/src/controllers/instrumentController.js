const Instrument = require("../models/instrument");
exports.getInstruments = async (req, res) => {
  const instruments = await Instrument.find();
  res.json(instruments);
};
exports.addInstrument = async (req, res) => {
  const { symbol, exchange, instrumentType, lastTradedPrice } = req.body;

  const instrument = await Instrument.create({
    symbol,
    exchange,
    instrumentType,
    lastTradedPrice
  });
  res.status(201).json(instrument);
};

