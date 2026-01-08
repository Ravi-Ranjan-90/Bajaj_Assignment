const Order = require("../models/order");
const Trade = require("../models/trade");
const Portfolio = require("../models/portfolios");
const Instrument = require("../models/instrument");

exports.placeOrder = async (req, res) => {
  const { symbol, side, orderType, quantity, price } = req.body;
  if (quantity <= 0) {
    return res.status(400).json({ message: "Quantity must be greater than 0" });
  }
  if (orderType === "LIMIT" && !price) {
    return res.status(400).json({ message: "Price required for LIMIT order" });
  }
  const instrument = await Instrument.findOne({ symbol });
  if (!instrument) {
    return res.status(404).json({
      message: `Instrument ${symbol} not found`
    });
  }
  const executionPrice = orderType === "MARKET" ? instrument.lastTradedPrice : price;
  const order = await Order.create({
    symbol,
    side,
    orderType,
    quantity,
    price: executionPrice,
    status: "EXECUTED"
  });

  await Trade.create({
    orderId: order._id,
    symbol,
    quantity,
    price: executionPrice,
    side
  });

  let holding = await Portfolio.findOne({ symbol });

  if (!holding) {
    holding = await Portfolio.create({
      symbol,
      quantity,
      averagePrice: executionPrice
    });
  } else {
    const totalQty = holding.quantity + quantity;
    holding.averagePrice =
      (holding.averagePrice * holding.quantity +
        executionPrice * quantity) / totalQty;
    holding.quantity = totalQty;
    await holding.save();
  }

  res.status(201).json(order);
};

exports.getOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);
  res.json(order);
};
