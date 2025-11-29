const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({
      message: "No Token Provided",
    });
  }
  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token",
    });
  }
}

function authorize(roles = []) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        message: "No user info",
      });
    }
    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }
    return next();
  };
}

module.exports = {
  authenticate,
  authorize,
};
