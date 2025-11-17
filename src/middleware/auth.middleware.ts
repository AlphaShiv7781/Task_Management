import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../utils/jwt";
import { failure } from "../utils/apiResponse";

export interface AuthRequest extends Request {
  user?: { id: number };
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return failure(res, 401, "Missing or invalid Authorization header");
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = verifyAccessToken(token);
    req.user = { id: payload.userId };
    next();
  } catch {
    return failure(res, 401, "Invalid or expired access token");
  }
};
