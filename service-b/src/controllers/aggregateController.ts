import { NextFunction, Request, Response } from 'express';
import { GetAggregatesQuery } from '../schemas/aggregate';
import { Aggregate } from '../models/Aggregate';

export const getAggregates = async (
  req: Request & { validatedQuery?: GetAggregatesQuery },
  res: Response,
  next: NextFunction,
) => {
  try {
    const { sensor_id, limit } = req.validatedQuery as GetAggregatesQuery;
    const filter = sensor_id ? { sensor_id } : {};
    const docs = await Aggregate.find(filter)
      .sort({ window_end: -1 })
      .limit(limit);
    res.json(docs);
  } catch (err) {
    next(err);
  }
};
