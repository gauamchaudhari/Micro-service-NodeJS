const express = require("express");
const {
  register,
  refresh,
  login,
  logout,
} = require("../controllers/authController");
const validate = require("../middlewares/validate");
const yup = require("yup");

const router = express.Router();

const registerSchema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
  name: yup.string().optional(),
});

const loginSchema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
});

const refreshSchema = yup.object({
  refreshToken: yup.string().required(),
});

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/refresh", validate(refreshSchema), refresh);
router.post("/logout", logout);

module.exports = router;
