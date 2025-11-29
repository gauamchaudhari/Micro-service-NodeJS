const express = require("express");
const router = express.Router();
const controller = require("../controllers/order.controller");
const { authenticate, authorize } = require("../middleware/auth");

router.post("/", authenticate, controller.createOrder);
router.get("/", authenticate, controller.getAllOrder);

module.exports = router;
