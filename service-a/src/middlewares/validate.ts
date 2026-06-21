import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AppError } from './errorHandler';

function buildValidationError(issues: z.core.$ZodIssue[]): AppError {
  const err = new Error(issues.map((i) => i.message).join(', ')) as AppError;
  err.status = 400;
  return err;
}

export const validateBody = <T extends z.ZodType>(schema: T) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(buildValidationError(result.error.issues));
    }
    req.body = result.data;
    next();
  };
};

export const validateQuery = <T extends z.ZodType>(schema: T) => {
  return (
    req: Request & { validatedQuery?: z.infer<T> },
    _res: Response,
    next: NextFunction
  ) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      return next(buildValidationError(result.error.issues));
    }
    req.validatedQuery = result.data;
    next();
  };
};