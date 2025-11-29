const Product = require("../models/product.model");
const {
  createProductSchema,
  updateProductSchema,
} = require("../validations/ product.validation");

module.exports = {
  create: async (req, res) => {
    try {
      const validated = await createProductSchema.validate(req.body, {
        abortEarly: false,
      });
      const product = await Product.create(validated);
      res.json({ message: "Product created", product });
    } catch (err) {
      res.status(400).json({ errors: e.errors });
    }
  },
  getAll: async (req, res) => {
    const products = await Product.findAll({ order: [["id", "DESC"]] });
    res.json(products);
  },
  getOne: async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  },
  update: async (req, res) => {
    try {
      const validated = await updateProductSchema.validate(req.body, {
        abortEarly: false,
      });
      const product = await Product.findByPk(req.params.id);
      if (!product)
        return res.status(404).json({ message: "Product not found" });
      await product.update(validated);
      res.json({ message: "Product updated", product });
    } catch (e) {
      res.status(400).json({ errors: e.errors });
    }
  },
  delete: async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    await product.destroy();
    res.json({ message: "Product deleted" });
  },
};
