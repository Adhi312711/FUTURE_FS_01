module.exports = (req, res, next) => {
  const adminKey = req.headers["x-admin-key"];

  if (adminKey !== "admin123") {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
};
