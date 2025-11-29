const express = require("express");
require("dotenv").config();
const cors = require("cors");
const sequelize = require("./src/config/db");
const productRoutes = require("./src/routes/product.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);

sequelize.sync().then(() => {
  console.log("Database synced");
});

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => console.log(`Product Service running on port ${PORT}`));
