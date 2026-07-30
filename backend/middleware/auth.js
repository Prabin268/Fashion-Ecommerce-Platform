import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  const token = req.headers.token;
  if (!token) return res.json({ success: false, message: "Login again" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Use decoded.id or decoded._id depending on your token payload
    req.body.userId = decoded.id || decoded._id;
    next();
  } catch (error) {
    res.json({ success: false, message: "Invalid token" });
  }
};

export default authUser;