const Order = require("../models/order.model");
const productService = require("../services/product.service");

const createOrder = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const token = req.headers.authorization;
    const product = await productService.getProduct(productId, toke);

    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    const order = await Order.create({
      productId,
      quantity,
      userId: req.user.id,
    });
    return res.json({ message: "Order created", order });
  } catch (error) {
    return res.status(500).json({ error: err.message });
  }
};

const getAllOrder = async (req, res) => {
  const orders = await Order.findAll();
  res.json(orders);
};

module.exports = {
  createOrder,
  getAllOrder,
};
