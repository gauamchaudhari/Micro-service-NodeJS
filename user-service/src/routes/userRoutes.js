const express = require("express");
const router = express.Router();
const {
  getMe,
  updateMe,
  getById,
  listUsers,
} = require("../controllers/userController");
const { authenticate, authorize } = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validate");
const yup = require("yup");

const updateSchema = yup.object({
  name: yup.string().optional(),
  phone: yup.string().optional(),
  address: yup.string().optional(),
  avatarUrl: yup.string().url().optional(),
  meta: yup.object().optional(),
});

router.get("/me", authenticate, getMe);
router.put("/me", authenticate, validate(updateSchema), updateMe);

router.get("/", authenticate, authorize(["admin"]), listUsers);
router.get("/:id", authenticate, authorize(["admin"]), getById);

module.exports = router;
