import { Request, Response, NextFunction } from 'express';
import { pool } from '../db/pool';
import { ReadingInput, GetReadingsQuery } from '../schemas/reading';

export const createReading = async (
  req: Request<object, object, ReadingInput>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sensor_id, temperature, humidity } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO readings (sensor_id, temperature, humidity)
       VALUES ($1, $2, $3) RETURNING *`,
      [sensor_id, temperature, humidity]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    next(error);
  }
};

export const getReadings = async (
  req: Request & { validatedQuery?: GetReadingsQuery },
  res: Response,
  next: NextFunction
) => {
  try {
    const { sensor_id, limit } = req.validatedQuery as GetReadingsQuery;
    const params: (string | number)[] = [];
    let sql = 'SELECT * FROM readings';
    if (sensor_id) {
      params.push(sensor_id);
      sql += ` WHERE sensor_id = $${params.length}`;
    }
    params.push(limit);
    sql += ` ORDER BY recorded_at DESC LIMIT $${params.length}`;
    const { rows } = await pool.query(sql, params);
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

export const compute = (_req: Request, res: Response) => {
  let x = 0;
  for (let i = 0; i < 5e6; i++) x += Math.sqrt(i);
  res.json({ result: x });
};