const jwt = require("jsonwebtoken");

exports.protect = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    res.locals.user = null;
    return res.redirect("/login");
  }

  try {
    const decoded = jwt.verify(token, "secretKey");
    req.user = decoded;
    res.locals.user = decoded;
    next();
  } catch (err) {
    res.locals.user = null;
    return res.redirect("/login");
  }
};