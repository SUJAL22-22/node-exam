const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.getRegister = (req, res) => {
  res.render("register", { user: req.user });
};

exports.register = async (req, res) => {
  const hashedPassword = await bcrypt.hash(req.body.password, 10);

  const user = new User({
    username: req.body.username,
    password: hashedPassword,
    role: req.body.role   
  });

  await user.save();
  res.redirect("/login");
};

exports.getLogin = (req, res) => {
  res.render("login", { user: req.user });
};

exports.login = async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user) return res.status(400).render("login", { 
    user: req.user, 
    error: "User not found" 
  });

  const isMatch = await bcrypt.compare(req.body.password, user.password);
  if (!isMatch) return res.status(400).render("login", { 
    user: req.user, 
    error: "Invalid credentials" 
  });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    "secretKey",
    { expiresIn: "1d" }
  );

  res.cookie("token", token);
  res.redirect("/");
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};