const app = require("./app");
const sequelize = require("./config/db");
const Profile = require("./models/Profile");

const PORT = process.env.PORT || 4100;
(async () => {
  try {
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => console.log(`User service running on ${PORT}`));
  } catch (err) {
    console.error("Failed to start", err);
    process.exit(1);
  }
})();
