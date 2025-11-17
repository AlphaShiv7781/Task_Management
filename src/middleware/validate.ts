import { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod";
import { failure } from "../utils/apiResponse";

export const validateBody =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return failure(res, 400, "Validation error", result.error.flatten());
    }
    req.body = result.data;
    next();
  };
