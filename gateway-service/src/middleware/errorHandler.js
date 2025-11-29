const ApiError = require("../utils/ApiError");

module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  if (statusCode >= 500) {
    console.error(err);
  } else {
    console.warn(err.message);
  }

  const payload = {
    status: "error",
    statusCode,
    message,
  };

  if (process.env.NODE_ENV !== "production" && err.stack) {
    payload.stack = err.stack;
  }
  res.status(statusCode).json(payload);
};
