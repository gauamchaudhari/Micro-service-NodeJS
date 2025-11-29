const app = require("./app");
const sequelize = require("./config/db");
const User = require("./models/User");

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => console.log(`Auth service running on ${PORT}`));
  } catch (err) {
    console.error("Failed to start auth service:", err);
    process.exit(1);
  }
})();
