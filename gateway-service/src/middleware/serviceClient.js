const axios = require("axios");
const SERVICE_TOKEN = process.env.SERVICE_TOKEN;

module.exports = (req, res, next) => {
  const incomingAuth = req.headers.authorization;
  const authHeader =
    incomingAuth || (SERVICE_TOKEN ? `Bearer ${SERVICE_TOKEN}` : undefined);

  req.serviceClient = axios.create({
    headers: authHeader ? { Authorization: authHeader } : {},
    timeout: 10000,
  });
  next();
};
