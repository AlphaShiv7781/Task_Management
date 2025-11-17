import { NextFunction, Request, Response } from "express";
import { failure } from "./apiResponse";

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const errorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err);
  if (err instanceof AppError) {
    return failure(res, err.statusCode, err.message);
  }
  return failure(res, 500, "Internal Server Error");
};
