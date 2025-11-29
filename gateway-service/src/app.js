const express = require("express");
const cors = require("cors");
const productProxy = require("./routes/product.proxy");
const orderProxy = require("./routes/order.proxy");
const serviceClient = require("./middleware/serviceClient");
const errorHandler = require("./middleware/errorHandler");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(errorHandler);
app.use(serviceClient);
// Routes
app.use("/api/products", productProxy);
app.use("/orders", orderProxy);

app.get("/", (req, res) => {
  res.send("API Gateway is running...");
});

const PORT = process.env.PORT || 4400;
app.listen(PORT, () => console.log(`Gateway running on port ${PORT}`));
