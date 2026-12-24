const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  const token = (req.headers.authorization || "").replace("Bearer ", "");

  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    if (!(await User.exists({ _id: id }))) throw new Error("User not found");
    req.userId = id;
    next();
  } catch (err) {
    res.status(401).json({ message: "Please log in first" });
  }
};