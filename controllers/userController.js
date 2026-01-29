const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const catchAsync = require("../utils/catchAsync");

const signToken = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });

// REGISTER
exports.register = catchAsync(async (req, res, next) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ message: "Please provide username, email, and password" });
  }

  const newUser = await User.create({ username, email, password });
  const token = signToken(newUser._id);

  res.status(201).json({
    status: "success",
    token,
    data: { user: { id: newUser._id, username, email } }
  });
});

// LOGIN
exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Please provide email and password" });

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Incorrect email or password" });
  }

  const token = signToken(user._id);
  res.status(200).json({ status: "success", token });
});
