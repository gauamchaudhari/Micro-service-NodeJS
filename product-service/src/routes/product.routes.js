const express = require("express");
const auth = require("../middleware/authMiddleware");
const productController = require("../controllers/product.controller");

const router = express.Router();

router.post("/", auth, productController.create);
router.get("/", auth, productController.getAll);
router.get("/:id", auth, productController.getOne);
router.put("/:id", auth, productController.update);
router.delete("/:id", auth, productController.delete);

module.exports = router;
