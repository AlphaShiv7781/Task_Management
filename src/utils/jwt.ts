import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import { env } from "../config/env";

interface AccessPayload extends JwtPayload {
  userId: number;
}

const accessTokenOptions: SignOptions = {
  expiresIn: env.JWT_ACCESS_EXPIRES_IN, // TS-safe now
} as SignOptions;

const refreshTokenOptions: SignOptions = {
  expiresIn: env.JWT_REFRESH_EXPIRES_IN, // TS-safe now
} as SignOptions;

export const signAccessToken = (userId: number): string => {
  const payload: AccessPayload = { userId };
  return jwt.sign(payload, env.JWT_ACCESS_SECRET as string, accessTokenOptions);
};

export const signRefreshToken = (userId: number): string => {
  const payload: AccessPayload = { userId };
  return jwt.sign(payload, env.JWT_REFRESH_SECRET as string, refreshTokenOptions);
};

export const verifyAccessToken = (token: string): AccessPayload => {
  return jwt.verify(token, env.JWT_ACCESS_SECRET as string) as AccessPayload;
};

export const verifyRefreshToken = (token: string): AccessPayload => {
  return jwt.verify(token, env.JWT_REFRESH_SECRET as string) as AccessPayload;
};
