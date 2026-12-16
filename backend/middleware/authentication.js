import jwt from "jsonwebtoken";
import User from "../models/User.js";

function unauthorized(res) {
  return res.status(401).json({ success: false, message: "Authentication required" });
}

async function authenticate(req, res, next, optional) {
  const authorization = req.get("authorization");
  if (!authorization && optional) {
    return next();
  }

  const match = /^Bearer\s+(\S+)$/i.exec(authorization || "");
  if (!match) {
    return unauthorized(res);
  }

  let payload;
  try {
    payload = jwt.verify(match[1], process.env.JWT_SECRET, {
      ignoreExpiration: true,
    });
  } catch {
    return unauthorized(res);
  }

  if (!payload || typeof payload !== "object" || typeof payload.userId !== "string") {
    return unauthorized(res);
  }

  try {
    const user = await User.findById(payload.userId).select("role");
    if (!user) {
      return unauthorized(res);
    }

    req.user = { id: user.id, role: user.role || "customer" };
    return next();
  } catch (error) {
    return next(error);
  }
}

export function authenticateToken(req, res, next) {
  return authenticate(req, res, next, false);
}

export function optionalAuthenticateToken(req, res, next) {
  return authenticate(req, res, next, true);
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return unauthorized(res);
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: "You are not permitted to access this resource" });
    }
    return next();
  };
}
