import bcrypt from "bcrypt";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken
} from "../utils/jwt";
import { AppError } from "../utils/errorHandler";

const userRepo = AppDataSource.getRepository(User);

export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const existing = await userRepo.findOne({ where: { email } });
  if (existing) {
    throw new AppError("Email already in use", 400);
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = userRepo.create({ name, email, password: hashed });
  await userRepo.save(user);

  const accessToken = signAccessToken(user.id);
  const refreshToken = signRefreshToken(user.id);

  user.refreshToken = refreshToken;
  await userRepo.save(user);

  return { user, accessToken, refreshToken };
};

export const loginUser = async (email: string, password: string) => {
  const user = await userRepo.findOne({ where: { email } });
  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError("Invalid credentials", 401);
  }

  const accessToken = signAccessToken(user.id);
  const refreshToken = signRefreshToken(user.id);
  user.refreshToken = refreshToken;
  await userRepo.save(user);

  return { user, accessToken, refreshToken };
};

export const refreshTokens = async (refreshToken: string) => {
  if (!refreshToken) {
    throw new AppError("Refresh token required", 400);
  }

  const payload = verifyRefreshToken(refreshToken);

  const user = await userRepo.findOne({
    where: { id: payload.userId }
  });

  if (!user || user.refreshToken !== refreshToken) {
    throw new AppError("Invalid refresh token", 401);
  }

  const newAccess = signAccessToken(user.id);
  const newRefresh = signRefreshToken(user.id);

  user.refreshToken = newRefresh;
  await userRepo.save(user);

  return { accessToken: newAccess, refreshToken: newRefresh };
};

export const logoutUser = async (refreshToken: string) => {
  if (!refreshToken) return;

  try {
    const payload = verifyRefreshToken(refreshToken);
    const user = await userRepo.findOne({
      where: { id: payload.userId }
    });

    if (user) {
      user.refreshToken = null;
      await userRepo.save(user);
    }
  } catch {
    // ignore invalid token on logout
  }
};
