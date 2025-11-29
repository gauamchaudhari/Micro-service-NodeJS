const bcrypt = require("bcrypt");
const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} = require("../utils/token");
const user = require("../models/User");

const register = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;
  const existing = await User.findOne({ where: { email } });
  if (existing)
    return res.status(409).json({
      message: "Email already exists",
    });

  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10");
  const hashed = await bcrypt.hash(password, saltRounds);
  const user = await User.create({ email, password: hashed, name });

  const accessToken = signAccessToken({ userId: user.id, role: user.role });
  const refreshToken = signRefreshToken({ userId: user.id });

  user.refreshToken = refreshToken;
  await user.save();
  res.status(201).json({
    message: "Registration successfully",
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const accessToken = signAccessToken({ userId: user.id, role: user.role });
  const refreshToken = signRefreshToken({ userId: user.id });

  user.refreshToken = refreshToken;
  await user.save();

  res.json({
    message: "Login successfully",
    accessToken,
    refreshToken,
    user: { id: user.id, email: user.email, name: user.name },
  });
});

const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken)
    return res.status(400).json({ message: "No refresh token provided" });

  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch (err) {
    return res.status(401).json({ message: "Invalid refresh token" });
  }
  const user = await User.findByPk(payload.userId);
  if (!user || user.refreshToken !== refreshToken) {
    return res.status(401).json({ message: "Invalid refresh token" });
  }

  const accessToken = signAccessToken({ userId: user.id, role: user.role });
  const newRefresh = signRefreshToken({ userId: user.id });

  user.refreshToken = newRefresh;
  await user.save();

  res.json({ accessToken, refreshToken: newRefresh });
});

const logout = asyncHandler(async (req, res) => {
  const { userId } = req.body;
  const user = await User.findByPk(userId);
  if (user) {
    user.refereshToken = null;
    await user.save();
  }
  res.status(200).json({
    message: "Logged out",
  });
});

module.exports = {
  register,
  login,
  refresh,
  logout,
};
