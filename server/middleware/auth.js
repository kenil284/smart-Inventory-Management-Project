import jwt from "jsonwebtoken";

const JWT_SECRET = "mysupersecret";

export async function auth(req, res, next) {
  try {
    const token = req.headers.authorization;
    console.log(token)

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided"
      });
    }

    
    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded; // { id, role }

    next();

  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
}