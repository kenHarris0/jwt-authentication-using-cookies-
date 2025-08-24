const jwt = require("jsonwebtoken");

const userAuth = async (req, res, next) => {
  const { token } = req.cookies;
  console.log(req);

  if (!token) {
    return res.status(401).json({ success: false, message: "unauthorized access" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.id) {
      req.user = { id: decoded.id };   
      if (req.body) {
        req.body.userId = decoded.id;  
      }
      next();
    } else {
      return res.status(401).json({ success: false, message: "unauthorized access" });
    }
  } catch (err) {
    return res.status(401).json({ success: false, message: "invalid token" });
  }
};

module.exports = userAuth;
