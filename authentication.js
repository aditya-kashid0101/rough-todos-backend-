require("dotenv").config();
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;

function auth(req, res, next) {
  const token = req.headers.token;
  const decoded = jwt.verify(token, secret);
  if (decoded) {
    req.userId = decoded.id;
    next();
  } else {
    res.send(403).json({
      message: "Invalid Credentials",
    });
  }
}
module.exports = {
  auth,
  secret,
};
