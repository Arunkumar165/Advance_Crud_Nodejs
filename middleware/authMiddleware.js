const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next){
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).send("Not authorized");

  try {
    const decoded = jwt.verify(token, "arun@123");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).send("Invalid token");
  }
};

module.exports = authMiddleware;