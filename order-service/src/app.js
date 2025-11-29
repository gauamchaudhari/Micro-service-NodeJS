const express = require("express");
require("dotenv").config();
const sequelize = require("./config/db");
const orderRoutes = require("./routes/order.routes");

const app = express();
app.use(express.json());
app.use("/api/orders", orderRoutes);

app.get("/health", (req, res) => {
  res.send("Order service is running and up with healthy...");
});

sequelize.sync().then(() => console.log("Order DB synced"));
const PORT = process.env.PORT || 4300;
app.listen(PORT, () => console.log(`Order service running on ${PORT}`));
