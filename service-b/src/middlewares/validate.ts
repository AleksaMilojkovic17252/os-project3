import z from 'zod';
import { AppError } from './errorHandler';
import { NextFunction, Request, Response } from 'express';

const buildValidationError = (issues: z.core.$ZodIssue[]) => {
  const err = new Error(issues.map((i) => i.message).join(', ')) as AppError;
  err.status = 400;
  return err;
};

export const validateQuery = <T extends z.ZodType>(schema: T) => {
  return (
    req: Request & { validatedQuery?: z.infer<T> },
    _res: Response,
    next: NextFunction,
  ) => {
    const body = schema.safeParse(req.query);
    if (!body.success) return next(buildValidationError(body.error.issues));
    req.validatedQuery = body.data;
    next();
  };
};
