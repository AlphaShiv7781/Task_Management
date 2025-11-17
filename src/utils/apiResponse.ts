import { Response } from "express";

export const success = (
  res: Response,
  statusCode: number,
  data: unknown,
  message = "Success"
) => {
  return res.status(statusCode).json({ success: true, message, data });
};

export const failure = (
  res: Response,
  statusCode: number,
  message: string,
  details?: unknown
) => {
  return res.status(statusCode).json({ success: false, message, details });
};
