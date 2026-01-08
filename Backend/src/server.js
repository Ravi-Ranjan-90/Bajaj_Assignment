const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/v1/instruments", require("./routes/instrumentRoutes"));
app.use("/api/v1/orders", require("./routes/orderRoutes"));
app.use("/api/v1/trades", require("./routes/tradeRoutes"));
app.use("/api/v1/portfolio", require("./routes/portfolioRoutes"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

