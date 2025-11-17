import { Request, Response, NextFunction } from "express";
import { success } from "../utils/apiResponse";
import {
  loginUser,
  logoutUser,
  refreshTokens,
  registerUser
} from "../services/auth.service";
import { AppError } from "../utils/errorHandler";

export const registerHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password } = req.body;
    const { user, accessToken, refreshToken } = await registerUser(
      name,
      email,
      password
    );
    return success(
      res,
      201,
      {
        user: { id: user.id, name: user.name, email: user.email },
        accessToken,
        refreshToken
      },
      "User registered"
    );
  } catch (err) {
    next(err);
  }
};

export const loginHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    const { user, accessToken, refreshToken } = await loginUser(
      email,
      password
    );
    return success(
      res,
      200,
      {
        user: { id: user.id, name: user.name, email: user.email },
        accessToken,
        refreshToken
      },
      "Logged in"
    );
  } catch (err) {
    next(err);
  }
};

export const refreshHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      throw new AppError("refreshToken is required", 400);
    }
    const tokens = await refreshTokens(refreshToken);
    return success(res, 200, tokens, "Token refreshed");
  } catch (err) {
    next(err);
  }
};

export const logoutHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) {
      await logoutUser(refreshToken);
    }
    return success(res, 200, null, "Logged out");
  } catch (err) {
    next(err);
  }
};
