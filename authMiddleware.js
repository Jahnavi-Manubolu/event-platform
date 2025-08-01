const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const bearer = req.header('Authorization');
  const token = bearer && bearer.split(' ')[1]; // ✅ Get just the token part

  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

module.exports = authMiddleware;
