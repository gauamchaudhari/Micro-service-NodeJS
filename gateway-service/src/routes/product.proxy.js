const express = require("express");
const auth = require("../middleware/auth");
const productController = require("../controllers/ProductController");
const router = express.Router();

// Get all products
router.get("/", auth, productController.getAllProducts);
router.post("/create", auth, productController.createProduct);
router.get("/:id", auth, productController.getProductById);
module.exports = router;
