const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {
  const authHeader = req.header.authorization;
  if (!authHeader)
    return res.status(401).json({
      message: "No Token provided",
    });

  const token = authHeader.split("")[1];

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
      res.status(403).json({
        message: "Forbidden",
      });
    }
    next();
  };
}

module.exports = {
  authenticate,
  authorize,
};
