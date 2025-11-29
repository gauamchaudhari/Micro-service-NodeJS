const asyncHandler = require("express-async-handler");
const Profile = require("../models/Profile");
const { Op } = require("sequelize");

const getMe = asyncHandler(async (req, res) => {
  const authUserId = req.user.userId;
  let profile = await Profile.findOne({ where: { authUserId } });
  if (!profile) {
    profile = await Profile.create({ authUserId, name: null });
  }
  return res.json({ profile });
});

const updateMe = asyncHandler(async (req, res) => {
  const authUserId = req.user.userId;
  const { name, phone, address, avatarUrl, meta } = req.body;
  let profile = await Profile.findOne({ where: { authUserId } });
  if (!profile) {
    profile = await Profile.create({
      authUserId,
      name,
      phone,
      address,
      avatarUrl,
      meta,
    });
    return res.json({ profile });
  }
  if (name !== undefined) profile.name = name;
  if (phone !== undefined) profile.phone = phone;
  if (address !== undefined) profile.address = address;
  if (avatarUrl !== undefined) profile.avatarUrl = avatarUrl;
  if (meta !== undefined) profile.meta = meta;
  await profile.save();
  res.json({ profile });
});

const listUsers = asyncHandler(async (req, res) => {
  const { q, limit = 20, offset = 0 } = req.query;
  const where = {};
  if (q) {
    where[Op.or] = [
      { name: { [Op.like]: `%${q}%` } },
      { phone: { [Op.like]: `%${q}%` } },
      { address: { [Op.like]: `%${q}%` } },
    ];
  }
  const users = await Profile.findAndCountAll({
    where,
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [["createdAt", "DESC"]],
  });
  res.json({ total: users.count, rows: users.rows });
});

const getById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const profile = await Profile.findByPk(id);
  if (!profile) return res.status(404).json({ message: "Profile not found" });
  res.json({ profile });
});

module.exports = {
  getMe,
  updateMe,
  listUsers,
  getById,
};
